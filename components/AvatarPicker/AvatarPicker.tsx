"use client";

import { useState } from "react";
import Image from "next/image";
import css from '@/app/(private routes)/profile/ProfilePage.module.css';

type AvatarPickerProps = {
  avatar: string;
};

export default function AvatarPicker({ avatar }: AvatarPickerProps) {
  const [preview, setPreview] = useState(avatar);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
  }

  return (
    <div>
          <Image
              className={css.avatar}
        src={preview}
        alt="User Avatar"
        width={120}
        height={120}
      />
      <input
        id="avatar"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
}