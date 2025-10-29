import React, { use, useState } from "react";

const Users = ({ usersPromise }) => {
  const initialUsers = use(usersPromise);
  const [users, setUsers] = useState(initialUsers);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newUser = { name, email };

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After save data : ", data);
        if (data.insertedId) {
          newUser._id = data.insertedId;
          const newUsers = [...users, newUser];
          setUsers(newUsers);
          alert("User added Successfully");
          e.target.reset();
        }
      });
  };

  const handleDeleteuser = (id) => {
    console.log("user:", id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After delete", data);
        if (data.deletedCount) {
          alert("Deleted Successfully");
          const remaining = users.filter((user) => user._id !== id);
          setUsers(remaining);
        }
      });
  };

  return (
    <div>
      <form
        onSubmit={handleAddUser}
        className="bg-amber-200 text-center w-7/10 mx-auto p-5"
      >
        <p className="text-xl font-bold">Simple CURD</p>
        <input
          className="border-black border-1 bg-gray-200 mb-2 px-3 "
          type="text"
          name="name"
          placeholder="name"
        />
        <br />
        <input
          className="border-black border-1 bg-gray-200 mb-2 px-3 "
          type="email"
          name="email"
          placeholder="email"
        />
        <br />
        <input
          className="border-black border-1 bg-gray-200 mb-2 px-3 "
          type="submit"
          value="Add User"
        />
        <br />
      </form>

      <h2 className="bg-blue-500 text-center w-7/10 mx-auto p-5 text-white text-lg font-semibold my-3">
        Users : {users.length}
      </h2>

      <div className="w-7/10 bg-yellow-300 mx-auto m-3 p-5 ">
        {users.map((user) => (
          <p className="mt-2" key={users._id}>
            {user.name} : {user.email}
            <button
              onClick={() => handleDeleteuser(user._id)}
              className="border-green-100 bg-green-950 text-white rounded-full h-5 w-5 m-2 cursor-pointer"
            >
              x
            </button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
