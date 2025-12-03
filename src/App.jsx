import React, { useReducer, useState, useContext } from 'react'
import './App.css'

// const INITIAL_USERS = [
//   { name: 'william', age: 33, sex: '男' },
//   { name: 'cindy', age: 31, sex: '女' },
//   { name: 'jack', age: 40, sex: '男' }
// ];

// const TABLE_COLUMNS = ['name', 'age', 'sex'];

// function TableHead({ columnName, onSort, activeName }) {
//   const handleClick = () => {
//     onSort(columnName);
//   };

//   const isActive = activeName === columnName;

//   return (
//     <th style={{ cursor: 'pointer' }} onClick={handleClick}>
//       {columnName}
//       {isActive && <span style={{ marginLeft: '8px' }}>▲</span>}
//     </th>
//   );
// }

// function UsersRow({ user }) {
//   return (
//     <tr>
//       <td>{user.name}</td>
//       <td>{user.age}</td>
//       <td>{user.sex}</td>
//     </tr>
//   );
// }

// function SortedTable({ users }) {
//   const [userList, setUserList] = useState(users);
//   const [sortedColumn, setSortedColumn] = useState(null);

//   const handleSort = (columnName) => {
//     setUserList((prevUsers) => {
//       return [...prevUsers].sort((a, b) => {
//         const aValue = a[columnName];
//         const bValue = b[columnName];

//         if (aValue > bValue) return 1;
//         if (aValue < bValue) return -1;
//         return 0;
//       });
//     });
//     setSortedColumn(columnName);
//   };

//   return (
//     <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
//       <thead>
//         <tr>
//           {TABLE_COLUMNS.map((column) => (
//             <TableHead
//               key={column}
//               columnName={column}
//               onSort={handleSort}
//               activeName={sortedColumn}
//             />
//           ))}
//         </tr>
//       </thead>
//       <tbody>
//         {userList.map((user) => (
//           <UsersRow key={user.name} user={user} />
//         ))}
//       </tbody>
//     </table>
//   );
// }

const INITIAL_TASKS = [
  { id: 0, text: 'Philosopher\'s Path', done: true },
  { id: 1, text: 'Visit the temple', done: false },
  { id: 2, text: 'Drink matcha', done: false },
];

const TaskContext = React.createContext(null);

function AddTask() {
  const [text, setText] = useState('');
  const { dispatch } = useContext(TaskContext);

  const handleAddTask = () => {
    dispatch({ type: 'add', text });
    setText('');
  }

  return (
    <section>
      <input type="text" value={text} onChange={(e) => { setText(e.target.value) }} placeholder="Add task" />
      <button onClick={handleAddTask}>Add</button>
    </section>
  );
}

function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const { dispatch } = useContext(TaskContext);
  const [text, setText] = useState(task.text);

  const onhandleDelete = () => {
    dispatch({ type: 'delete', id: task.id });
  }

  const onSave = () => {
    dispatch({ type: "edit", id: task.id, text: text });
    setIsEditing(false);
  }

  return (
    <div>
      <input type="checkbox" checked={task.done} onChange={() => { dispatch({ type: "toggle", id: task.id }) }} />
      {isEditing &&
        <>
          <input type="text" value={text} onChange={(e) => { setText(e.target.value) }} />
          <button onClick={onSave}>Save</button>
        </>
      }
      {!isEditing &&
        <>
          <span>{task.text}</span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      }
      <button onClick={onhandleDelete}>Delete</button>
    </div>
  );
}

function TaskList() {
  const { tasks } = useContext(TaskContext);
  return (
    <>
      {tasks.map((task) => {
        return <Task key={task.id} task={task} />;
      })}
    </>
  );
}

function tasksReducer(state, action) {
  if (action.type === 'add') {
    return [
      ...state,
      {
        id: state.length,
        text: action.text,
        done: false,
      },
    ];
  } else if (action.type === 'delete') {
    const restTasks = [...state].filter(i => i.id !== action.id);
    return restTasks;
  } else if (action.type === 'toggle') {
    return state.map(task => {
      if (task.id === action.id) {
        return {
          ...task,
          done: !task.done
        }
      } else {
        return task;
      }
    });
  } else if (action.type === 'edit') {
    return state.map((task) => {
      if (task.id === action.id) {
        return {
          ...task,
          text: action.text
        }
      } else {
        return task;
      }
    });
  }
}

function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, INITIAL_TASKS);
  return (
    <TaskContext value={{ tasks, dispatch }}>
      <h1>Day off in Kyoto</h1>
      <AddTask />
      <TaskList />
    </TaskContext>
  );
}


export default App;
