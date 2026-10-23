import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "highlight" })
export class HighlightPipe implements PipeTransform {

        private static readonly MIN_QUERY_LENGTH = 2;

        private static readonly LINK = /\[([^\]]*)\]\(([^)]*)\)/g;

        transform(value: string | null | undefined, query: string | null | undefined): string {
                const text = value ?? "";
                const term = (query ?? "").trim();
                if (text.length === 0 || term.length < HighlightPipe.MIN_QUERY_LENGTH) {
                        return text;
                }
                return HighlightPipe.highlightMarkdown(text, new RegExp(HighlightPipe.escape(term), "gi"));
        }

        private static highlightMarkdown(text: string, pattern: RegExp): string {
                const parts: string[] = [];
                let cursor = 0;
                let match: RegExpExecArray | null;
                HighlightPipe.LINK.lastIndex = 0;
                while ((match = HighlightPipe.LINK.exec(text)) !== null) {
                        parts.push(HighlightPipe.wrap(text.slice(cursor, match.index), pattern));
                        parts.push(`[${HighlightPipe.wrap(match[1], pattern)}](${match[2]})`);
                        cursor = HighlightPipe.LINK.lastIndex;
                }
                parts.push(HighlightPipe.wrap(text.slice(cursor), pattern));
                return parts.join("");
        }

        private static wrap(text: string, pattern: RegExp): string {
                return text.replace(pattern, found => `<mark>${found}</mark>`);
        }

        private static escape(term: string): string {
                return term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
}
