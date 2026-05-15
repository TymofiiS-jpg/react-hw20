import { useSelector } from "react-redux";

const UserList = () => {
  const users = useSelector((state) => state.users.users);

  return (
    <div>
      <h1>Список пользователей</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            Имя: {user.name} | Возраст: {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
