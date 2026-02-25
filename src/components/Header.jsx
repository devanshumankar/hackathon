import { CgProfile } from "react-icons/cg";
import { FaCartPlus, FaSearch, FaRegMoon } from "react-icons/fa";
import { GoSun } from "react-icons/go";
import bgImage from "../assets/image.jpeg";
import { useEffect } from "react";

function Header({ theme, setTheme }) {
	useEffect(() => {
		document.documentElement.classList.remove("light", "dark");
		document.documentElement.classList.add(theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme(theme === "light" ? "dark" : "light");
	};

	return (
		<>
			<header className="bg-black/90 dark:bg-gray-900 shadow-md text-white dark:text-white">
				<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
					<h1 className="text-xl md:text-2xl font-bold">Auro Glass</h1>

					{/* Search */}
					<div className="w-full md:w-1/3 order-3 md:order-none">
						<div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-800">
							<input
								type="text"
								placeholder="Search products..."
								className="w-full outline-none text-sm text-black dark:text-white bg-transparent"
							/>
							<FaSearch className="text-gray-500 dark:text-gray-300" />
						</div>
					</div>

					{/* Right Icons */}
					<div className="flex items-center gap-4 md:gap-6">
						<div className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
							<CgProfile />
							<span className="hidden sm:inline text-sm">Profile</span>
						</div>

						<div className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
							<FaCartPlus />
							<span className="hidden sm:inline text-sm">Cart</span>
						</div>

						{/* Theme Toggle */}
						<button
							onClick={toggleTheme}
							className="text-xl hover:scale-110 transition cursor-pointer"
						>
							{theme === "light" ?
								<FaRegMoon />
							:	<GoSun />}
						</button>
					</div>
				</div>
			</header>

			<main className="relative w-full h-[800px] overflow-hidden">
				<img
					src={bgImage}
					alt="Banner"
					className="absolute inset-0 w-full h-full object-cover scale-100 hover:scale-110 transition-transform duration-[4000ms] ease-out"
				/>

				<div className="absolute inset-0 bg-black/50" />

				<div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
					<span className="text-lg md:text-xl font-medium tracking-wide mb-2 animate-pulse">
						India’s #1 Bottle Delivery App
					</span>

					<h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight animate-pulse">
						Experience Fast & Easy Online Ordering with the Auro Glass
					</h1>

					<button className="px-6 py-3 bg-red-600 hover:bg-red-700 transition rounded-full font-semibold shadow-lg hover:scale-105 cursor-pointer">
						Order Now
					</button>
				</div>
			</main>
		</>
	);
}

export default Header;
