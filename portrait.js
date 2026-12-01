// Optional effects settings. Position values are fractions of the photo dimensions.
window.PORTRAIT_SETTINGS = {
  // Which way the wind blows the hair: x 1 = to the right, -1 = to the left; y -0.2 = slightly up.
  wind: { x: 1, y: -0.2 },
  // Optional: dark clothing areas (polygons) so they breathe instead of blowing like hair.
  // Example: [[[0.05, 0.88], [0.20, 0.87], [0.25, 1.0], [0.05, 1.0]]]
  body: [],
  // Optional: if a hand is visible, its outline (polygon)...
  hand: [],
  // ...and each finger as a line from knuckle to fingertip, e.g. [[0.23, 0.55], [0.26, 0.49], [0.29, 0.46]]
  fingers: []
};
