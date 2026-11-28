import { useState } from "react";
import { useAuth } from "@/auth/AuthProvider";

type ProfileActionButtonProps = {
  username: string;
  initialFollowing: boolean;
};

export function ProfileActionButton({
  username,
  initialFollowing,
}: ProfileActionButtonProps) {
  const { user, getAuthenticationHeader } = useAuth();
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user || user.username === username) {
    return null;
  }

  // ...
}