export default function Profile() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <>
      <h1>Profile</h1>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </>
  );
}