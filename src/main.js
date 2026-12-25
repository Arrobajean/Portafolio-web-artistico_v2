import "./styles/main.scss";
import { initRouter } from "./router/router";
import { initDemoNotice } from "./utils/demoNotice";
import { initMenu } from "./utils/menu";
import { initViewer } from "./utils/viewer";

initDemoNotice();
initMenu();
initViewer();
initRouter();
