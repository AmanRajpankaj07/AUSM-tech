"use client";
import React, { useState, useEffect } from 'react';
import {
  Menu,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Triangle,
  PlayCircle,
  Watch,
  User,
  LogOut,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
} from 'lucide-react';

// --- Data Interfaces ---
interface StockDataItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isUp: boolean;
}

interface NewsArticle {
  id: number;
  image: string;
  title: string;
  description: string;
  source: string;
}

// --- Mock Data ---
const MOCK_STOCK_DATA: StockDataItem[] = [
  { symbol: 'S&P 500', name: 'S&P 500', price: '4,510.25', change: '+1.2%', isUp: true },
  { symbol: 'DOW', name: 'Dow Jones', price: '34,980.50', change: '-0.8%', isUp: false },
  { symbol: 'NASDAQ', name: 'Nasdaq', price: '14,020.75', change: '+2.5%', isUp: true },
  { symbol: 'TSLA', name: 'Tesla', price: '260.10', change: '-3.1%', isUp: false },
  { symbol: 'AAPL', name: 'Apple', price: '185.90', change: '+1.9%', isUp: true },
  { symbol: 'MSFT', name: 'Microsoft', price: '345.50', change: '+0.5%', isUp: true },
];

const MOCK_TOP_NEWS: NewsArticle[] = [
  {
    id: 1,
    image: 'https://placehold.co/1200x600/1e293b/ffffff?text=Global+Markets',
    title: 'Global Markets Rally as Investors Eye Growth',
    description: 'Stocks surged today across major indexes as positive earnings boosted investor confidence...',
    source: 'Financial Times',
  },
  {
    id: 2,
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=AI+Breakthrough',
    title: 'New AI Breakthrough Promises Faster Processing',
    description: 'Researchers have unveiled a new AI model that could revolutionize data analysis.',
    source: 'Tech Insider',
  },
  {
    id: 3,
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=Energy+Transition',
    title: 'Energy Transition Accelerates with New Policy',
    description: 'A new global policy is set to fast-track investments in renewable energy infrastructure.',
    source: 'Reuters',
  },
  {
    id: 3,
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=Energy+Transition',
    title: 'Energy Transition Accelerates with New Policy',
    description: 'A new global policy is set to fast-track investments in renewable energy infrastructure.',
    source: 'Reuters',
  },
  {
    id: 3,
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=Energy+Transition',
    title: 'Energy Transition Accelerates with New Policy',
    description: 'A new global policy is set to fast-track investments in renewable energy infrastructure.',
    source: 'Reuters',
  },
  {
    id: 3,
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=Energy+Transition',
    title: 'Energy Transition Accelerates with New Policy',
    description: 'A new global policy is set to fast-track investments in renewable energy infrastructure.',
    source: 'Reuters',
  },
];

const MOCK_LATEST_NEWS: NewsArticle[] = [
  {
    id: 4,
    image: 'https://placehold.co/100x100/1e293b/ffffff?text=Oil',
    title: 'Oil prices hit 3-month high on supply concerns',
    description: '',
    source: 'CNBC',
  },
  {
    id: 5,
    image: 'https://placehold.co/100x100/1e293b/ffffff?text=Earnings',
    title: 'Tech giants report strong quarterly earnings',
    description: '',
    source: 'Bloomberg',
  },
  {
    id: 6,
    image: 'https://placehold.co/100x100/1e293b/ffffff?text=Climate',
    title: 'Climate summit breakthrough on carbon emissions',
    description: '',
    source: 'BBC News',
  },
  {
    id: 7,
    image: 'https://placehold.co/100x100/1e293b/ffffff?text=SpaceX',
    title: 'SpaceX announces new reusable rocket prototype',
    description: '',
    source: 'Space.com',
  },
];

// --- Components ---
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 md:hidden">
            <Menu size={24} />
          </button>
          <a href="#" className="flex items-center">
            <h1 className="text-3xl font-extrabold text-indigo-700 tracking-wide">
            AUSM                            
            </h1>
          </a>
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-700">
            {['Markets', 'Business', 'Investing', 'Tech', 'Politics', 'Video'].map((item) => (
              <a key={item} href="#" className="hover:text-blue-600 transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block lg:w-64">
            <input
              type="text"
              placeholder="Search quotes, news & videos"
              className="w-full rounded-full border border-gray-300 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <button className="hidden sm:block rounded-full border border-gray-400 px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
            WATCHLIST
          </button>
         <a href="/sigin" className="hidden md:block p-2 text-gray-600 hover:text-gray-800 transition-colors">
             <button className="hidden sm:block rounded-full bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            SIGN UP
          </button>
          </a>

          <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-2 text-gray-600 md:hidden">
            <Search size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menus */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg p-4 space-y-2 text-sm">
          {['Markets', 'Business', 'Investing', 'Tech', 'Politics', 'Video'].map((item) => (
            <a key={item} href="#" className="block px-4 py-2 hover:bg-gray-100 rounded-md">
              {item}
            </a>
          ))}
        </div>
      )}
      {isSearchOpen && (
        <div className="md:hidden bg-white p-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search quotes, news & videos"
              className="w-full rounded-full border border-gray-300 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      )}
    </header>
  );
};

const StockTicker: React.FC<{ data: StockDataItem[] }> = ({ data }) => {
  return (
    <div className="bg-gray-50 border-y border-gray-200 shadow-sm overflow-x-auto scrollbar-hide">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-2">
        {data.map((item) => (
          <div key={item.symbol} className="flex flex-shrink-0 items-center space-x-2">
            <span className="text-xs font-semibold uppercase text-gray-600">{item.symbol}</span>
            <span className="text-sm font-bold text-gray-900">{item.price}</span>
            <span className={`text-sm font-semibold flex items-center gap-0.5 ${item.isUp ? 'text-green-600' : 'text-red-600'}`}>
              {item.isUp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const NewsGrid: React.FC<{ topNews: NewsArticle[]; latestNews: NewsArticle[] }> = ({ topNews, latestNews }) => {
  const [hero, ...restOfTopNews] = topNews;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-3">
      {/* Main & Related Stories */}
      <section className="lg:col-span-2">
        {/* Main Hero Article */}
        {hero && (
          <article className="group relative overflow-hidden rounded-lg shadow-xl mb-6 lg:mb-8">
            <img src={hero.image} alt={hero.title} className="w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <span className="mb-2 inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide opacity-80">
                Top Story
              </span>
              <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                {hero.title}
              </h2>
              <p className="mt-2 text-sm text-gray-200 md:text-base">
                {hero.description}
              </p>
            </div>
          </article>
        )}

        {/* Supporting Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {restOfTopNews.map((article) => (
            <article key={article.id} className="group overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl">
              <img src={article.image} alt={article.title} className="w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="p-4">
                <h3 className="text-lg font-semibold leading-tight text-gray-800 group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{article.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Latest News Sidebar */}
      <aside className="lg:col-span-1">
        <h3 className="mb-4 text-xl font-bold text-gray-800">Latest News</h3>
        <div className="space-y-4">
          {latestNews.map((article) => (
            <a key={article.id} href="*" className="flex items-center space-x-3 group transition-colors duration-200">
              <Triangle size={12} className="flex-shrink-0 transform rotate-90 text-gray-400" />
              <p className="text-sm text-gray-800 leading-tight group-hover:text-blue-600">{article.title}</p>
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-lg font-semibold mb-4">About Us</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">Contact</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500"><Twitter size={24} /></a>
              <a href="#" className="hover:text-blue-500"><Facebook size={24} /></a>
              <a href="#" className="hover:text-blue-500"><Linkedin size={24} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Subscribe</h4>
            <p className="text-sm text-gray-300 mb-2">Get daily news updates.</p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="rounded-l-md px-4 py-2 text-sm text-gray-900 focus:outline-none" />
              <button type="submit" className="rounded-r-md bg-blue-600 px-4 py-2 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                Sign Up
              </button>
            </form>
          </div>
        </div>
        <hr className="my-8 border-gray-700" />
        <p className="text-center text-sm text-gray-500">&copy; 2024 CNBC. All rights reserved.</p>
      </div>
    </footer>
  );
};

// Main App Component
const App: React.FC = () => {
  const [stocks, setStocks] = useState<StockDataItem[]>([]);
  const [topNews, setTopNews] = useState<NewsArticle[]>([]);
  const [latestNews, setLatestNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    // In a real application, you would fetch data from an API here.
    // For this example, we'll use the mock data.
    setStocks(MOCK_STOCK_DATA);
    setTopNews(MOCK_TOP_NEWS);
    setLatestNews(MOCK_LATEST_NEWS);
  }, []);

  return (
    <div className="bg-white font-sans text-gray-900">
      <Header />
      <StockTicker data={stocks} />
      <main>
        <NewsGrid topNews={topNews} latestNews={latestNews} />
      </main>
      <Footer />
    </div>
  );
};

export default App;

