import React from "react";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 px-6 font-sans text-slate-600">
			<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
				{/* Brand Column */}
				<div className="space-y-4">
					<h2 className="text-2xl font-light tracking-widest text-slate-900 uppercase">
						Aura Glass
					</h2>
					<p className="text-sm leading-relaxed">
						Elevating your hydration ritual through mindful design and pure
						materials.
					</p>
					<div className="flex space-x-4 pt-2">
						{/* Social Icons Placeholder */}
						<a href="#" className="hover:text-blue-500 transition-colors">
							IG
						</a>
						<a href="#" className="hover:text-blue-500 transition-colors">
							PN
						</a>
						<a href="#" className="hover:text-blue-500 transition-colors">
							TT
						</a>
					</div>
				</div>

				{/* Navigation Links */}
				<div>
					<h3 className="font-semibold text-slate-900 mb-4">Shop</h3>
					<ul className="space-y-2 text-sm">
						<li>
							<a href="/glassware" className="hover:underline">
								All Glassware
							</a>
						</li>
						<li>
							<a href="/accessories" className="hover:underline">
								Accessories
							</a>
						</li>
						<li>
							<a href="/sets" className="hover:underline">
								The Ritual Sets
							</a>
						</li>
					</ul>
				</div>

				<div>
					<h3 className="font-semibold text-slate-900 mb-4">Support</h3>
					<ul className="space-y-2 text-sm">
						<li>
							<a href="/shipping" className="hover:underline">
								Shipping & Returns
							</a>
						</li>
						<li>
							<a href="/care" className="hover:underline">
								Care Guide
							</a>
						</li>
						<li>
							<a href="/wholesale" className="hover:underline">
								Wholesale
							</a>
						</li>
					</ul>
				</div>

				{/* Newsletter - The only "Client" part */}
				<div className="space-y-4">
					<h3 className="font-semibold text-slate-900 mb-4">Newsletter</h3>
					<p className="text-xs italic">Join the Aura for exclusive drops.</p>
					<form className="flex">
						<input
							type="email"
							placeholder="Email address"
							className="bg-white border border-slate-300 px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-slate-400"
						/>
						<button className="bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-800 transition-colors">
							Join
						</button>
					</form>
				</div>
			</div>

			<div className="max-w-7xl mx-auto pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest">
				<p>© {currentYear} Aura Glass Company. All Rights Reserved.</p>
				<div className="flex space-x-6 mt-4 md:mt-0">
					<a href="/privacy" className="hover:text-slate-900">
						Privacy
					</a>
					<a href="/terms" className="hover:text-slate-900">
						Terms
					</a>
					<a href="/accessibility" className="hover:text-slate-900">
						Accessibility
					</a>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
