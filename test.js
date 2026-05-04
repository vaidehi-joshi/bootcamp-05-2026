const { distanceBetweenPoints } = require('./index');

// describe('distanceBetweenPoints', () => {
//   it('should return the distance between two points', () => {
//     const distance = distanceBetweenPoints(0, 0, 3, 4);
//     expect(distance).toBe(500);
//   });
// });``

describe('distanceBetweenPoints', () => {
  it('it should be a line', () => {
    const distance = distanceBetweenPoints(1, 3, 1, 4);
    expect(distance!=0).toBe(true);
  });
});
