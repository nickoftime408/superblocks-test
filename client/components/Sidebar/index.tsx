import { Icon } from "@/components/ui/icon";

export default function Sidebar() {
  return (
    <aside className="flex flex-col w-[240px] min-w-[240px] h-full bg-[#111827] text-white p-6">
      <div className="mb-8">
        <h2 className="text-lg font-semibold">Nexamp</h2>
      </div>
      <nav className="flex flex-col gap-1">
        <SidebarLink icon="layout-dashboard" label="Dashboard" active />
        <SidebarLink icon="users" label="Users" />
        <SidebarLink icon="zap" label="Credits" />
        <SidebarLink icon="settings" label="Settings" />
      </nav>
    </aside>
  );
}

function SidebarLink({
  icon,
  label,
  active = false,
}: {
  icon: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded text-sm cursor-pointer transition-colors ${
        active
          ? "bg-white/10 text-white font-medium"
          : "text-white/70 hover:bg-white/5 hover:text-white"
      }`}
    >
      <Icon icon={icon} className="size-4" />
      <span>{label}</span>
    </div>
  );
}
