import type { ReactNode } from "react";
import Page from "../components/Page";
import "./GameEmbed.css";

interface GameEmbedProps {
  title: string;
  itchId: number;
  children: ReactNode;
}

export default function GameEmbed({ title, itchId, children }: GameEmbedProps) {
  return (
    <Page title={title} centered>
      <div className="page-head">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>

      <iframe
        className="game-embed"
        src={`https://itch.io/embed/${itchId}`}
        title={`${title} by SlimyBridge on itch.io`}
        allowFullScreen
      />
    </Page>
  );
}
