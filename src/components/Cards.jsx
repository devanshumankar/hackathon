import React from "react";
import Card from "./Card";
import "../css/cards.css";

function Cards({ products, theme }) {
	return (
		<div
			className="cards-container"
			style={{ background: theme == "dark" ? "#020617" : "white" }}
		>
			<span id="temp"></span>
			{products.map((product) => (
				<Card key={product.id} product={product} />
			))}
		</div>
	);
}

export default Cards;
