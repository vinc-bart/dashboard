"use client";

import { useRouter } from "@/i18n/navigation";
import { Select } from "@/components/ui/input";

export function SqualesStationSelect({
  label,
  value,
  stations,
}: Readonly<{
  label: string;
  value: string;
  stations: { id: string; label: string }[];
}>) {
  const router = useRouter();
  return (
    <div className="max-w-sm">
      <Select
        label={label}
        value={value}
        onValueChange={(station: string | null) => {
          if (!station) return;
          router.push(`/dashboard/air?tab=underground&station=${station}`);
        }}
        options={stations.map((station) => ({
          value: station.id,
          label: station.label,
        }))}
      />
    </div>
  );
}
