import { Button } from "@/components/ui/button";

type CardProps = {
  title: string;

  description: string;

  buttonLabel: string;

  buttonVariant?: "primary" | "secondary" | "tertiary";
};

const cardColors = {
  primary: "bg-blue-100 border-blue-300",

  secondary: "bg-green-100 border-green-300",

  tertiary: "bg-yellow-100 border-yellow-300",
};

export function Card({
  title,
  description,
  buttonLabel,
  buttonVariant = "primary",
}: CardProps) {
  return (
    <div className={`border rounded-lg p-6 ${cardColors[buttonVariant]}`}>
      <h1 className="text-xl font-semibold mb-2">{title}</h1>

      <p className="text-gray-600 mb-4">{description}</p>

      <Button variant={buttonVariant}>{buttonLabel}</Button>
    </div>
  );
}
