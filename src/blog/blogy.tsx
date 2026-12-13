import { Outlet, useParams } from "react-router-dom";
import Page from "../components/Page";
import "./blog.css";

function BlogLayout() {
  const { slug } = useParams();

  return (
    <Page
      title="Blog"
      backTo={slug ? "/blog" : "/"}
      backLabel={slug ? "All posts" : "Home"}
    >
      <Outlet />
    </Page>
  );
}

export default BlogLayout;
