import { useLoadingStore } from "../../store/loadingStore";

export default function GlobalLoading(){
  const loading = useLoadingStore(s=>s.loading);
  if(!loading) return null;
  return(
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-400 border-t-green-400"></div>
    </div>
  );
}