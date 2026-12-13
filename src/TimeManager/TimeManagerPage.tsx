import FlexBox from "./flexBox";
import Page from "../components/Page";
import "./KanbanBoard.css";

export default function TimeManager() {
  return (
    <Page title="Task Manager" column="64rem">
      <div className="column kanban">
        <div className="page-head">
          <h1>Task Manager</h1>
          <p>Drag tasks between columns to organize your day.</p>
        </div>
        <FlexBox />
      </div>
    </Page>
  );
}
