export default function Container({ children }: any) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        {children}
      </div>
    );
  }