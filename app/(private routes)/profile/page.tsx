import { Metadata } from 'next';
import css from './ProfilePage.module.css';
import Link from 'next/link';
import { getMe } from '@/lib/api/serverApi';
import AvatarPicker from '@/components/AvatarPicker/AvatarPicker';

export async function generateMetadata(): Promise<Metadata> {
  const user = await getMe();

  return {
    title: `Profile ${user.username}`,
    description: `User ${user.username} profile page`,
    openGraph: {
      type: "profile",
      url: "https://09-auth-lime-omega.vercel.app/",
      title: `Profile ${user.username}`,
      description: "Profile page",
      images: [
        {
          url: user.avatar,
          alt: `${user.username}'s avatar`,
        },
      ],
    },
  };
}
const Profile = async () => {
const user = await getMe();
    return (
       <main className={css.mainContent}>
  <div className={css.profileCard}>
      <div className={css.header}>
	     <h1 className={css.formTitle}>Profile Page</h1>
	     <Link href="/profile/edit" className={css.editProfileButton}>
	       Edit Profile
	     </Link>
	   </div>
     <div className={css.avatarWrapper}>
          <AvatarPicker avatar={user.avatar} />
    </div>
    <div className={css.profileInfo}>
      <p>
        Username: {user.username}
      </p>
      <p>
        Email: {user.email}
      </p>
    </div>
  </div>
</main>

   ) 
}
export default Profile;