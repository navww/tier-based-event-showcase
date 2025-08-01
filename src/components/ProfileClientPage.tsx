'use client';

import { useState } from 'react';
import { upgradeTier } from '@/app/actions';

const tiers = ['free', 'silver', 'gold', 'platinum'];

export default function ProfileClientPage({
  user,
}: {
  user: {
    firstName: string | null;
    publicMetadata: {
      tier?: string;
    };
  };
}) {
  const [currentTier, setCurrentTier] = useState(
    user.publicMetadata.tier || 'free'
  );
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async (newTier: string) => {
    setIsUpgrading(true);
    try {
      await upgradeTier(newTier);
      setCurrentTier(newTier);
    } catch (error) {
      console.error('Failed to upgrade tier:', error);
      alert('Failed to upgrade tier. Please try again.');
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <p>Welcome, {user.firstName}!</p>
      <p>Your current tier is: {currentTier}</p>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Upgrade Your Tier</h2>
        <div className="flex space-x-4">
          {tiers.map((tier) => (
            <button
              key={tier}
              onClick={() => handleUpgrade(tier)}
              disabled={isUpgrading || currentTier === tier}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
            >
              {isUpgrading ? 'Upgrading...' : `Upgrade to ${tier}`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
