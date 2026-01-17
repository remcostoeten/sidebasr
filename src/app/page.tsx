"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Sidebar } from "@/features/sidebar/ui/sidebar"
import { CommandPalette } from "@/features/command-palette/ui/command-palette"
import { useFeatureFlag } from "@/features/feature-flags/ui/feature-flags-provider";
import { CommandPaletteHandle } from "@/features/command-palette/domain/types";

export default function Home() {
  const commandPaletteRef = useRef<CommandPaletteHandle>(null);
  const showCommandPalette = useFeatureFlag("commandPalette");

  return (
    <div className='w-screen h-screen flex '>
      <div>
        {showCommandPalette && <CommandPalette ref={commandPaletteRef} />}
        <Sidebar onSearchClick={() => commandPaletteRef.current?.open()} />
      </div>
      <main className="flex flex-1 flex-col gap-4 p-4 pt-0 mt-4">
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <div className="bg-foreground/5 aspect-video rounded-xl flex items-center justify-center">
            <p className=' text-xl text-muted-foreground'>Source code <Link className='underline' href='https://github.com/remcostoeten/sidebar' target='_blank'>here</Link>.</p>
          </div>
          <div className="bg-foreground/5 aspect-video rounded-xl" />
          <div className="bg-foreground/5 aspect-video rounded-xl" />
        </div>
        <div className="bg-foreground/5  flex-1 rounded-xl md:min-h-min" />
      </main>
    </div>

  )
}
