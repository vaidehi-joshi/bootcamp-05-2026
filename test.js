const { distanceBetweenPoints } = require('./index');

describe('distanceBetweenPoints', () => {
  it('should return the distance between two points', () => {
    const distance = distanceBetweenPoints(0, 0, 3, 4);
    expect(distance).toBe(500);
  });
});