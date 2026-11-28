import { useState } from "react";
import { useAuth } from "@/auth/AuthProvider";
import type { Relationship } from "@/app/users/[username]/page";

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

  async function handleClick() {
    const authentication = getAuthenticationHeader();
    if (!authentication) return;

    const action = isFollowing ? "unfollow" : "follow";
    setIsSubmitting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/users/${username}/${action}`,
        {
          method: "POST",
          headers: {
            Authentication: authentication,
          },
        },
      );
      if (!res.ok) return;

      const relationship = (await res.json()) as Relationship;
      setIsFollowing(relationship.following);
    } finally {
      setIsSubmitting(false);
    }
  }

  // return (<button ...>) が入る想定
}