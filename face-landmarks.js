(() => {
  "use strict";

  const visionUrl = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21";
  const modelUrl = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

  // MediaPipe eye contours ordered left to right, with shared corners.
  const eyelidLandmarks = [
    {
      upper: [33, 246, 161, 160, 159, 158, 157, 173, 133],
      lower: [33, 7, 163, 144, 145, 153, 154, 155, 133]
    },
    {
      upper: [362, 398, 384, 385, 386, 387, 388, 466, 263],
      lower: [362, 382, 381, 380, 374, 373, 390, 249, 263]
    }
  ];

  window.detectPortraitFace = async (image) => {
    const { FaceLandmarker, FilesetResolver } = await import(`${visionUrl}/vision_bundle.mjs`);
    const files = await FilesetResolver.forVisionTasks(`${visionUrl}/wasm`);
    const detector = await FaceLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: modelUrl },
      runningMode: "IMAGE",
      numFaces: 1
    });

    try {
      const [mesh] = detector.detect(image).faceLandmarks;
      if (!mesh) return null;

      const eyes = eyelidLandmarks.map(({ upper, lower }) => ({
        upper: upper.map((index) => mesh[index]),
        lower: lower.map((index) => mesh[index])
      }));
      const forehead = mesh[10], chin = mesh[152];
      const leftCheek = mesh[234], rightCheek = mesh[454];
      const face = {
        x: (leftCheek.x + rightCheek.x) / 2,
        y: (forehead.y + chin.y) / 2,
        w: Math.abs(rightCheek.x - leftCheek.x) * 0.56,
        h: (chin.y - forehead.y) * 0.54
      };

      if (face.w <= 0 || face.h <= 0) return null;
      return { eyes, face };
    } finally {
      detector.close();
    }
  };
})();
