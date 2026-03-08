export default function ErrorMessage({ message }: any) {
    return (
      <div className="text-red-400">
        {message}
      </div>
    );
  }