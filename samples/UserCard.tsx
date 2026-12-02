import { useEffect, useState, type FC } from "react";
import { Avatar } from "./Avatar";

interface UserCardProps {
  userId: number;
  compact?: boolean;
}

interface User {
  name: string;
  email: string;
  isAdmin: boolean;
}

export const UserCard: FC<UserCardProps> = ({ userId, compact = false }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/users/${userId}`)
      .then((res) => res.json() as Promise<User>)
      .then((data) => {
        if (!cancelled) setUser(data);
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (!user) return null;

  return (
    <article className={compact ? "card card--compact" : "card"}>
      <Avatar name={user.name} size={compact ? 24 : 48} />
      <h2>{user.name}</h2>
      {user.isAdmin && <span className="badge">Admin</span>}
      <a href={`mailto:${user.email}`}>{user.email}</a>
    </article>
  );
};
