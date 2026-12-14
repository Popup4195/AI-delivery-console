from sqlalchemy.orm import Session

from app.database import engine
from app.models import Task


def main() -> None:
    with Session(engine) as session:
        task = Task(title="Week 1 database demo")
        session.add(task)
        session.flush()
        task_id = task.id
        session.commit()

    with Session(engine) as session:
        saved_task = session.get(Task, task_id)
        if saved_task is None:
            raise RuntimeError(f"Task {task_id} was not found in the database.")

        print(f"Retrieved task #{saved_task.id} from the database: {saved_task.title}")


if __name__ == "__main__":
    main()