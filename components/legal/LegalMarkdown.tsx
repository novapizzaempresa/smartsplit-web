import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

type LegalMarkdownProps = {
  markdown: string;
};

/** First `#` stays h1; subsequent `#` become h2 for a11y hierarchy. */
function createComponents(): Components {
  let seenH1 = false;
  return {
    h1: ({ children }) => {
      if (!seenH1) {
        seenH1 = true;
        return <h1>{children}</h1>;
      }
      return <h2>{children}</h2>;
    },
  };
}

export function LegalMarkdown({ markdown }: LegalMarkdownProps) {
  return (
    <article className="prose-legal">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={createComponents()}>
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
