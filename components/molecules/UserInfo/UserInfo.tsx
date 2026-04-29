import type { UserInfoProps } from "@/types/components";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/atoms/Avatar";
import styles from "./UserInfo.module.css";

export function UserInfo({ name, email, avatar, role, className }: UserInfoProps) {
  return (
    <div className={cn(styles.userInfo, className)}>
      <Avatar src={avatar} name={name} size="md" status="online" />
      <div className={styles.details}>
        <p className={styles.name}>{name}</p>
        {email && <p className={styles.email}>{email}</p>}
        {role && <p className={styles.role}>{role}</p>}
      </div>
    </div>
  );
}
