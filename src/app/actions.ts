'use server';

import { clerkClient, currentUser } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function upgradeTier(newTier: string) {
  const user = await currentUser();
  if (!user) {
    throw new Error('You must be signed in to upgrade your tier.');
  }

  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(user.id, {
    publicMetadata: {
      tier: newTier,
    },
  });

  revalidatePath('/profile');
  revalidatePath('/events');
}
