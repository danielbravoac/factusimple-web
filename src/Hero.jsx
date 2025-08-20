import Button from "./Button";

const Hero = () => {
  return (
    <div className="grid grid-cols-12 py-12">
      <div className="col-span-4 space-y-4">
        <h1 className="text-4xl font-extrabold text-gray">
          La facturación electrónica{" "}
          <span className="text-primary">
            ILIMITADA más simple y confiable del Perú.
          </span>
        </h1>
        <p className="col-span-3 text-gray font-nunito">
          Agenda una demo gratuita y descubre como FactuSimple te ayuda a
          simplificar tu facturación y controlar tu negocio desde un solo lugar.
        </p>
        <Button />
      </div>
      <div className="col-span-7 col-start-6">
        <div className="bg-secondary w-full h-full rounded-tl-2xl rounded-bl-2xl"></div>
      </div>
    </div>
  );
};

export default Hero;
