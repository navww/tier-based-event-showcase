import { currentUser } from '@clerk/nextjs/server';
import ProfileClientPage from '@/components/ProfileClientPage';

const ProfilePage = async () => {
  const user = await currentUser();

  if (!user) {
    return <div>Not logged in</div>;
  }

  const userData = {
    firstName: user.firstName,
    publicMetadata: {
      tier: (user.publicMetadata.tier as string) || 'free',
    },
  };

  return <ProfileClientPage user={userData} />;
};

export default ProfilePage;
