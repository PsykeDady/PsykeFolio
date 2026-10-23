import { LevelPipe } from './levels.pipe';

describe('LevelPipe', () => {
  const pipe = new LevelPipe();

  it('should map percentages to labels', () => {
    expect(pipe.transform(0)).toBe('Infomative');
    expect(pipe.transform(25)).toBe('Basse');
    expect(pipe.transform(50)).toBe('Discrete');
    expect(pipe.transform(75)).toBe('Buone');
    expect(pipe.transform(100)).toBe('Ottime');
  });
});
