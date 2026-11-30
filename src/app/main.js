import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { createRouter } from './router.js';

createRouter(document.getElementById('app')).start();
