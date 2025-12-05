"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function GetCampaigns() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    async function fetchCampaigns() {
      const response = await fetch("https://api.alkhair.org/campaigns");

      const result = await response.json();

      setCampaigns(result.data);
    }

    fetchCampaigns();
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 max-w-5xl w-full mx-auto">
      {campaigns.map((campaign) => (
        <div key={campaign.id} className="p-2 m-2">
          <Image
            src={campaign.image}
            alt={campaign.imageAltText}
            width={300}
            height={100}
          />
          <h1 className="text-lg">{campaign.name}</h1>
          <p>{campaign.description}</p>
          <Link href={`/${campaign.slug}`}>Learn More</Link>
        </div>
      ))}
    </div>
  );
}
