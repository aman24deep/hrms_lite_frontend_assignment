import { AppSidebar } from "@/components/app-sidebar"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { Outlet, useLocation } from "react-router-dom"

export default function Layout() {
    const location = useLocation()

  const pathSegments = location.pathname.split("/").filter(Boolean)

  const currentPage =
    pathSegments.length === 0
      ? "Dashboard"
      : pathSegments[pathSegments.length - 1]
          .replace(/-/g, " ") 
          .replace(/\b\w/g, (char) => char.toUpperCase()) 

    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "16rem",
                }
            }
        >
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mr-2 data-[orientation=vertical]:h-4"
                    />
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbPage>{currentPage}</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>
                <main className="px-4 py-2">
                    <Outlet />
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}
