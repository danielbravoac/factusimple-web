import ButtonNav from "./ButtonNav";

const Header = () => {
  return (
    <header className="flex justify-between items-end">
      <img
        src="logo-factusimple-web.svg"
        alt="FactuSimple Logo"
        className="w-38"
      />
      <nav>
        <ul className="flex space-x-10 items-end font-nunito text-gray">
          <li>
            <a href="#home">Servicios</a>
          </li>
          <li>
            <a href="#about">Planes</a>
          </li>
          <li>
            <a href="#contact">Contacto</a>
          </li>
          <ButtonNav />
        </ul>
      </nav>
    </header>
  );
};

export default Header;
