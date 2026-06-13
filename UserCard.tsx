export function UserCard({ user }: { user: UserDTO }) {
  return (
    <div className="user-card">
      <span className="name">{user.name}</span>
      <span className="email">{user.email}</span>
    </div>
  );
}
