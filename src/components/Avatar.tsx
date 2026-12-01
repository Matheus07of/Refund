import {
  ForkKnifeIcon,
  BedIcon,
  CarIcon,
  WrenchIcon,
  ReceiptIcon,
} from "@phosphor-icons/react";

export type CategoryType =
  | "Alimentação"
  | "Hospedagem"
  | "Transporte"
  | "Serviços"
  | "Outros";

interface AvatarProps {
  category: CategoryType | string;
}

export function Avatar({ category }: AvatarProps) {
  function renderIcon() {
    switch (category) {
      case "Alimentação":
        return <ForkKnifeIcon size={18} weight="fill" />;
      case "Hospedagem":
        return <BedIcon size={18} weight="fill" />;
      case "Transporte":
        return <CarIcon size={18} weight="fill" />;
      case "Serviços":
        return <WrenchIcon size={18} weight="fill" />;
      default:
        return <ReceiptIcon size={18} weight="fill" />;
    }
  }

  return (
    <div className="w-8 h-8 rounded-full bg-gray-400 text-product-green-100 flex items-center justify-center shrink-0">
      {renderIcon()}
    </div>
  );
}

export default Avatar;