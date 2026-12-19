import ExtensionsList from "@/features/extensions/components/extensions-list";
import Topbar from "@/shared/components/topbar/topbar";

export default function App() {
  return (
    <div className="mx-auto flex max-w-[1234px] flex-col gap-500 px-200 pt-250 pb-800 md:px-400 md:pt-300 min-[70rem]:gap-800 min-[70rem]:pt-500">
      <Topbar />
      <main>
        <ExtensionsList />
      </main>
    </div>
  );
}
