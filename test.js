const { distanceBetweenPoints } = require('./index');

describe('distanceBetweenPoints', () => {
  it('returns the distance between two Cartesian points', () => {
    const distance = distanceBetweenPoints(0, 0, 3, );
    expect(distance).toBe(5000);
  });
});