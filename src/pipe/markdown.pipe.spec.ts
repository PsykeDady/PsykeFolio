import { MarkdownPipe } from './markdown.pipe';

describe('MarkdownPipe', () => {
  const pipe = new MarkdownPipe();

  it('should render strong text', () => {
    expect(pipe.transform('**bold**')).toBe("<strong class='buildedemp'>bold</strong>");
  });

  it('should render italic text', () => {
    expect(pipe.transform('*em*')).toBe("<em class='buildedemp'>em</em>");
  });

  it('should render links', () => {
    expect(pipe.transform('[site](https://example.com)')).toBe(
      '<a href="https://example.com">site</a>',
    );
  });

  it('should leave plain text untouched', () => {
    expect(pipe.transform('plain text')).toBe('plain text');
  });
});
