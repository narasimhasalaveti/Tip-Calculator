import { useState } from "react";

export default function App() {
	return (
		<div className="app-container">
			<TipCalculator />
		</div>
	);
}

function TipCalculator() {
	const [bill, setBill] = useState("");
	const [percentage1, setPercentage1] = useState(0);
	const [percentage2, setPercentage2] = useState(0);

	const tip = bill * ((percentage1 + percentage2) / 2 / 100);

	function HandleReset() {
		setBill("");
		setPercentage1(0);
		setPercentage2(0);
	}

	function HandleGenerateBill() {
		// Logic to generate the bill
	}

	return (
		<div>
			<Heading />
			<BillInput bill={bill} onSetBill={setBill}>
				<span>How much was the bill?</span>
			</BillInput>
			<SelectPercentage percentage={percentage1} onSelect={setPercentage1}>
				<span>How did you like the service?</span>
			</SelectPercentage>
			<SelectPercentage percentage={percentage2} onSelect={setPercentage2}>
				<span>How did your friend like the service?</span>
			</SelectPercentage>
			{bill > 0 && (
				<>
					<Output bill={bill} tip={tip} />
					<Button onReset={HandleReset} onGenerate={HandleGenerateBill} />
				</>
			)}
		</div>
	);
}

function Heading() {
	return <div className="app-heading">Tip Calculator</div>;
}

function BillInput({ children, bill, onSetBill }) {
	return (
		<div className="form-group">
			<label htmlFor="bill">{children}</label>
			<input
				type="number"
				id="bill"
				placeholder="Bill value"
				value={bill}
				onChange={(e) =>
					onSetBill(e.target.value === "" ? "" : Number(e.target.value))
				}
			/>
		</div>
	);
}

function SelectPercentage({ children, percentage, onSelect }) {
	return (
		<div className="form-group">
			<label>{children}</label>
			<select
				value={percentage}
				onChange={(e) => onSelect(Number(e.target.value))}
			>
				<option value="0">Dissatisfied (0%)</option>
				<option value="5">It was okay (5%)</option>
				<option value="10">It was good (10%)</option>
				<option value="20">Absolutely amazing! (20%)</option>
			</select>
		</div>
	);
}

function Output({ bill, tip }) {
	return (
		<div className="total-bill">
			You pay ${bill + tip} (${bill} + ${tip} tip)
		</div>
	);
}

function Button({ onReset, onGenerate }) {
	return (
		<div className="btn-container">
			<button className="btn" onClick={onReset}>
				Reset
			</button>
			<button className="btn" onClick={onGenerate}>
				Generate Bill
			</button>
		</div>
	);
}
