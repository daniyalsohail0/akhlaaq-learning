import Image from "next/image";
import React from "react";

export default async function page({ params }) {
  const { campaignId } = await params;

  const response = await fetch(
    `https://api.alkhair.org/campaigns/slug/${campaignId}`
  );

  const result = await response.json();

  const campaign = result.data;

  return (
    <div>
      <Image
        src={campaign.image}
        alt={campaign.imageAltText}
        width={400}
        height={100}
      />
      <h1>{campaign.name}</h1>
      <div>{campaign.content}</div>
    </div>
  );
}
