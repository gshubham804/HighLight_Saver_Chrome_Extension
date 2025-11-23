import HighlightList from './components/HighlightList';

function App() {
  return (
    <div className="w-[350px] min-h-[400px] bg-gray-50 font-sans">
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex justify-between items-center shadow-sm">
        <h1 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <span className="bg-blue-500 text-white p-1 rounded">HS</span>
          Highlight Saver
        </h1>
      </header>
      <main>
        <HighlightList />
      </main>
    </div>
  );
}

export default App;
