import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Ball from "./Ball";

interface PageProps {
  title: string;
  children: ReactNode;
  // Short pages sit in the middle of the screen; tools and lists start at the top
  centered?: boolean;
  backTo?: string;
  backLabel?: string;
  // Max width of the content column
  column?: string;
  // The small ball that closes every page
  ball?: boolean;
}

export default function Page({
  title,
  children,
  centered = false,
  backTo = "/",
  backLabel = "Home",
  column,
  ball = true,
}: PageProps) {
  useEffect(() => {
    document.title = `${title} | Evan Sphere`;
    return () => {
      document.title = "Evan Sphere";
    };
  }, [title]);

  return (
    <div
      className={`page${centered ? " page--centered" : ""}`}
      style={column ? ({ "--column": column } as CSSProperties) : undefined}
    >
      <Link to={backTo} className="page-back">
        <ArrowLeft size={20} aria-hidden />
        <span>{backLabel}</span>
      </Link>

      {children}

      {ball && <Ball className="ball--footer" />}
    </div>
  );
}
