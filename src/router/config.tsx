import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import GameFiRevolution from "../pages/articles/gamefi-revolution/page";
import NFTGaming from "../pages/articles/nft-gaming/page";
import BlockchainTechnology from "../pages/articles/blockchain-technology/page";
import MetaverseGaming from "../pages/articles/metaverse-gaming/page";
import DigitalEconomy from "../pages/articles/digital-economy/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/articles/gamefi-revolution",
    element: <GameFiRevolution />,
  },
  {
    path: "/articles/nft-gaming",
    element: <NFTGaming />,
  },
  {
    path: "/articles/blockchain-technology",
    element: <BlockchainTechnology />,
  },
  {
    path: "/articles/metaverse-gaming",
    element: <MetaverseGaming />,
  },
  {
    path: "/articles/digital-economy",
    element: <DigitalEconomy />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
