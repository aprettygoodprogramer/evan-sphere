import { useState } from "react";
import "./KanbanBoard.css";

interface Task {
  id: number;
  content: string;
  time: string;
}

const KanbanBoard: React.FC = () => {
  const [todo, setTodo] = useState<Task[]>([]);
  const [inProgress, setInProgress] = useState<Task[]>([]);
  const [finished, setFinished] = useState<Task[]>([]);
  const [taskContent, setTaskContent] = useState<string>("");
  const [taskTime, setTaskTime] = useState<string>("");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskContent.trim() && taskTime.trim()) {
      setTodo((prev) => [
        ...prev,
        { id: Date.now(), content: taskContent, time: taskTime },
      ]);
      setTaskContent("");
      setTaskTime("");
    }
  };

  const handleDragStart = (e: React.DragEvent, task: Task, column: string) => {
    e.dataTransfer.setData("task", JSON.stringify(task));
    e.dataTransfer.setData("fromColumn", column);
  };

  const handleDrop = (
    e: React.DragEvent,
    setColumn: React.Dispatch<React.SetStateAction<Task[]>>
  ) => {
    const task = JSON.parse(e.dataTransfer.getData("task")) as Task;
    const fromColumn = e.dataTransfer.getData("fromColumn");

    if (fromColumn === "todo")
      setTodo((prev) => prev.filter((t) => t.id !== task.id));
    if (fromColumn === "inProgress")
      setInProgress((prev) => prev.filter((t) => t.id !== task.id));
    if (fromColumn === "finished")
      setFinished((prev) => prev.filter((t) => t.id !== task.id));

    setColumn((prev) => [...prev, task]);
  };

  const allowDrop = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const columns = [
    { id: "todo", title: "Todo", tasks: todo, setTasks: setTodo },
    { id: "inProgress", title: "In progress", tasks: inProgress, setTasks: setInProgress },
    { id: "finished", title: "Finished", tasks: finished, setTasks: setFinished },
  ];

  return (
    <>
      <form className="kanban-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task name"
          aria-label="Task name"
          value={taskContent}
          onChange={(e) => setTaskContent(e.target.value)}
          className="field"
          required
        />
        <input
          type="time"
          aria-label="Task time"
          value={taskTime}
          onChange={(e) => setTaskTime(e.target.value)}
          className="field"
          required
        />
        <button type="submit" className="action">
          Add task
        </button>
      </form>

      <div className="kanban-board">
        {columns.map(({ id, title, tasks, setTasks }) => (
          <section
            key={id}
            className="kanban-column"
            onDrop={(e) => handleDrop(e, setTasks)}
            onDragOver={allowDrop}
          >
            <h2 className="rule-head">{title}</h2>
            {tasks.length === 0 && (
              <p className="kanban-empty">
                {id === "todo" ? "Add a task above to start." : "Drag a task here."}
              </p>
            )}
            {tasks.map((task) => (
              <div
                key={task.id}
                className="task"
                draggable
                onDragStart={(e) => handleDragStart(e, task, id)}
              >
                <span className={`dot task-dot--${id}`} aria-hidden="true" />
                <span>{task.content}</span>
                <time>{task.time}</time>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
};

export default KanbanBoard;
