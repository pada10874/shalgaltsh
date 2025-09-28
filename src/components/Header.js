export default function Header() {
  return (
    <div className="w-full h-[100px] bg-white border-1 text-black flex items-center justify-between">
      <div className="font-serif text-3xl">Fake Store</div>
      <div className="space-x-4 flex flex-row ">
        <div className="font-serif text-3xl">Products</div>
        <div className="font-serif text-3xl">Favorite</div>
      </div>
    </div>
  );
}
