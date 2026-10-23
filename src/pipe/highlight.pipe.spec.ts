import { HighlightPipe } from './highlight.pipe';

describe('HighlightPipe', () => {
  const pipe = new HighlightPipe();

  it('leaves the text untouched when the query is too short', () => {
    expect(pipe.transform('Certificazione Angular', 'a')).toBe('Certificazione Angular');
    expect(pipe.transform('Certificazione Angular', '')).toBe('Certificazione Angular');
    expect(pipe.transform(null, 'java')).toBe('');
  });

  it('wraps every match in a mark element', () => {
    expect(pipe.transform('Java, javascript e JavaEE', 'java')).toBe(
      '<mark>Java</mark>, <mark>java</mark>script e <mark>Java</mark>EE'
    );
  });

  it('escapes regular expression characters in the query', () => {
    expect(pipe.transform('C++ e C#', 'c++')).toBe('<mark>C++</mark> e C#');
  });

  it('highlights markdown link labels without touching the url', () => {
    expect(pipe.transform('[Link verifica Angular](https://angular.dev/angular)', 'angular')).toBe(
      '[Link verifica <mark>Angular</mark>](https://angular.dev/angular)'
    );
  });
});
