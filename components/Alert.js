class FUAlert extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
    <style>
        .notification-btn {
            background-color: transparent;
            font-weight: bold;
            color: #0e48fe;
            border: none;
            outline: none;
            cursor: pointer;
        }
        .notification {
            position: fixed; /* Changed from absolute to fixed to stick on screen scroll */
            left: 50%;
            transform: translateX(-50%);
            background-color: #ffebeb;
            border-radius: 0.2rem;
            overflow: hidden;
            display: none;
            justify-content: center;
            align-items: center;
            gap: 1rem;
            z-index: 99999; /* Increased to ensure it layers above modals and sidebars */
            transition: background-color 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); /* Added subtle shadow for visual depth */
        }
        .notification__warning {
            width: 1.5rem;
            margin-left: 1rem;
            fill: #e00000;
        }
        .notification__close {
            background-color: #ffc2c2;
            padding: 1rem;
            display: flex;
            cursor: pointer;
            border: none;
            outline: none;
            transition: background-color 0.3s ease;
        }
        .notification__close svg {
            width: 1rem;
            fill: #e00000;
        }

        .notification.theme-success {
            background-color: #eafbee; 
        }
        .notification.theme-success .notification__warning,
        .notification.theme-success .notification__close svg {
            fill: #1a8f34; 
        }
        .notification.theme-success .notification__close {
            background-color: #c5f2d0; 
        }

        .notification.theme-neutral {
            background-color: #e6f0ff; 
        }
        .notification.theme-neutral .notification__warning,
        .notification.theme-neutral .notification__close svg {
            fill: #0056b3; 
        }
        .notification.theme-neutral .notification__close {
            background-color: #cce0ff; 
        }

        .notification-show {
            animation: warning 400ms ease-in-out forwards;
            display: flex;
        }
        .notification-hide {
            animation: warningOut 400ms ease-in-out forwards;
            display: flex; 
        }
        @keyframes warning {
            0% { opacity: 0; top: 0rem; }
            5% { opacity: 0; }
            100% { opacity: 1; top: 2rem; } /* Adjusted down slightly for elegant spacing */
        }
        @keyframes warningOut {
            0% { opacity: 1; top: 2rem; }
            100% { opacity: 0; top: 0rem; }
        }
    </style>

    <div id="notification" class="notification">
        <svg id="icon-neutral" class="notification__warning" style="display: none;" viewBox="0 0 512 512" width="100" title="info-circle"><path d="M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 110c23.196 0 42 18.804 42 42s-18.804 42-42 42-42-18.804-42-42 18.804-42 42-42zm56 254c0 6.627-5.373 12-12 12h-88c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h12v-64h-12c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v100h12c6.627 0 12 5.373 12 12v24z"/></svg>
        <svg id="icon-success" class="notification__warning" style="display: none;" viewBox="0 0 512 512" width="100" title="check-circle"><path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628 0z"/></svg>
        <svg id="icon-warning" class="notification__warning" viewBox="0 0 512 512" width="100" title="exclamation-circle"><path d="M504 256c0 136.997-111.043 248-248 248S8 392.997 8 256C8 119.083 119.043 8 256 8s248 111.083 248 248zm-248 50c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z" /></svg> 
        <p id="msg"></p>
        <button type="button" id="close" class="notification__close">
            <svg viewBox="0 0 352 512" width="100" title="times"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" /></svg>
        </button>
    </div>
    `;

    this.shadowRoot.getElementById('close').addEventListener('click', () => this.hide());
  }

  show(message) {
    const notif = this.shadowRoot.getElementById('notification');
    this.shadowRoot.getElementById('msg').textContent = message;

    notif.classList.remove('theme-success', 'theme-neutral');
    
    this.shadowRoot.getElementById('icon-warning').style.display = 'block';
    this.shadowRoot.getElementById('icon-success').style.display = 'none';
    this.shadowRoot.getElementById('icon-neutral').style.display = 'none';

    this.triggerAnimation(notif);
  }
  
  success(message) {
    const notif = this.shadowRoot.getElementById('notification');
    this.shadowRoot.getElementById('msg').textContent = message;

    notif.classList.remove('theme-neutral');
    notif.classList.add('theme-success');
    
    this.shadowRoot.getElementById('icon-warning').style.display = 'none';
    this.shadowRoot.getElementById('icon-success').style.display = 'block';
    this.shadowRoot.getElementById('icon-neutral').style.display = 'none';

    this.triggerAnimation(notif);
  }

  neutral(message) {
    const notif = this.shadowRoot.getElementById('notification');
    this.shadowRoot.getElementById('msg').textContent = message;

    notif.classList.remove('theme-success');
    notif.classList.add('theme-neutral');
    
    this.shadowRoot.getElementById('icon-warning').style.display = 'none';
    this.shadowRoot.getElementById('icon-success').style.display = 'none';
    this.shadowRoot.getElementById('icon-neutral').style.display = 'block';

    this.triggerAnimation(notif);
  }

  triggerAnimation(notif) {
    notif.classList.remove('notification-hide');
    notif.classList.add('notification-show');
    
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.hide(), 3000);
  }

  hide() {
    const notif = this.shadowRoot.getElementById('notification');
    notif.classList.remove('notification-show');
    notif.classList.add('notification-hide');
  }
}

customElements.define('fu-alert', FUAlert);