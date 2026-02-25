import React from "react";

/**
 * Aura Glass Footer Component
 * Clean, semantic, and structurally organized.
 */
import "./aurafooter.css";
const AuraFooter = ({ theme }) => {
	const currentYear = new Date().getFullYear();

	const footerLinks = {
		shop: [
			{ name: "All Collections", href: "/collections" },
			{ name: "Limited Editions", href: "/limited" },
			{ name: "Accessories", href: "/accessories" },
			{ name: "Care Kits", href: "/care" },
		],
		company: [
			{ name: "Our Story", href: "/about" },
			{ name: "Sustainability", href: "/eco" },
			{ name: "Wholesale", href: "/wholesale" },
			{ name: "Careers", href: "/jobs" },
		],
		support: [
			{ name: "Shipping & Returns", href: "/shipping" },
			{ name: "Track Order", href: "/track" },
			{ name: "FAQ", href: "/faq" },
			{ name: "Contact Us", href: "/contact" },
		],
	};

	return (
		<footer
			style={{
				background: theme == "light" ? "white" : "rgb(43, 16, 5)",
				color: theme == "light" ? "black" : "aliceblue",
			}}
		>
			<div className="footer-top">
				<section>
					<h2 style={{ color: theme == "dark" ? "beige" : "red" }}>
						AURA GLASS
					</h2>
					<p>Elevating hydration through mindful design.</p>
					<div>
						<a href="https://instagram.com" aria-label="Instagram">
							Instagram
						</a>
						<a href="https://pinterest.com" aria-label="Pinterest">
							Pinterest
						</a>
					</div>
				</section>

				{/* Navigation Grid */}
				<nav>
					<div>
						<h3 style={{ color: theme == "dark" ? "beige" : "red" }}>Shop</h3>
						<ul>
							{footerLinks.shop.map((link) => (
								<li key={link.name}>
									<a href={link.href}>{link.name}</a>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 style={{ color: theme == "dark" ? "beige" : "red" }}>
							Company
						</h3>
						<ul>
							{footerLinks.company.map((link) => (
								<li key={link.name}>
									<a href={link.href}>{link.name}</a>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 style={{ color: theme == "dark" ? "beige" : "red" }}>
							Support
						</h3>
						<ul>
							{footerLinks.support.map((link) => (
								<li key={link.name}>
									<a href={link.href}>{link.name}</a>
								</li>
							))}
						</ul>
					</div>
				</nav>

				{/* Newsletter Section */}
				<section>
					<h3 style={{ color: theme == "dark" ? "beige" : "red" }}>
						Stay in the Flow
					</h3>
					<p>Join our mailing list for exclusive drops.</p>
					<form onSubmit={(e) => e.preventDefault()}>
						<input type="email" placeholder="email@example.com" required />
						<button type="submit">Join</button>
					</form>
				</section>
			</div>

			{/* Bottom Bar */}
			<aside>
				<p>&copy; {currentYear} Auro Glass Co. All rights reserved.</p>
				<ul>
					<li>
						<a href="/privacy">Privacy Policy</a>
					</li>
					<li>
						<a href="/terms">Terms of Service</a>
					</li>
				</ul>
			</aside>
		</footer>
	);
};

export default AuraFooter;
