import Image from "next/image"
import { ModeToggle } from "./ui/darkMode"
import { Separator } from "./ui/separator"
import { SidebarTrigger } from "./ui/sidebar"

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) py-2">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <div className="grow place-items-end">
          <div className="flex flex-row gap-5">
            <ModeToggle />
            <Image
              src='/blank-profile-picture.png'
              className="rounded-full"
              width={40}
              height={20}
              alt="avater"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
