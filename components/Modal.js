class FUModal extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.resolvePromise = null; 
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
    <style>
        .modal {
            position: fixed; 
            z-index: 100000; 
            left: 0;
            top: 0;
            width: 100%; 
            height: 100%; 
            overflow: auto; 
            background-color: rgba(0,0,0,0.5); 
            display: flex;
            align-items: center;
            justify-content: center;
            
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, visibility 0.3s ease;
        }

        .modal-content {
            background-color: #fefefe;
            padding: 24px;
            border-radius: 8px;
            max-width: 400px;
            width: 80%; 
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            text-align: center;
            
            transform: scale(0.8) translateY(-20px);
            transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .modal.show {
            opacity: 1;
            visibility: visible;
        }

        .modal.show .modal-content {
            transform: scale(1) translateY(0);
        }

        .close-span {
            color: #aaa;
            float: right;
            font-size: 28px;
            font-weight: bold;
            line-height: 20px;
            cursor: pointer;
        }

        .close-span:hover {
            color: black;
        }

        .msg {
            font-size: 1.1rem;
            margin-bottom: 20px;
            color: #333;
        }

        .modal-actions {
            display: flex;
            justify-content: center;
            gap: 12px;
        }

        .btn {
            padding: 8px 16px;
            border-radius: 4px;
            border: none;
            cursor: pointer;
            font-weight: bold;
            transition: transform 0.1s ease;
        }
        
        .btn:active {
            transform: scale(0.95);
        }

        .btn-confirm { background-color: #00778c; color: white; }
        .btn-cancel { background-color: #cc0000; color: white; }
    </style>

    <div id="modal" class="modal">
        <div class="modal-content">
            <span id="closeSpan" class="close-span">&times;</span>
            <p id="msg" class="msg"></p>
            <div class="modal-actions">
                <button id="btnCancel" class="btn btn-cancel">Cancel</button>
                <button id="btnConfirm" class="btn btn-confirm">Yes</button>
            </div>
        </div>
    </div>
    `;

    const modalWrapper = this.shadowRoot.getElementById('modal');

    this.shadowRoot.getElementById('closeSpan').addEventListener('click', () => this.hide(false));
    this.shadowRoot.getElementById('btnCancel').addEventListener('click', () => this.hide(false));
    this.shadowRoot.getElementById('btnConfirm').addEventListener('click', () => this.hide(true));

    modalWrapper.addEventListener('click', (e) => {
      if (e.target === modalWrapper) {
        this.hide(false);
      }
    });
  }

  confirm(message) {
    const modal = this.shadowRoot.getElementById('modal');
    this.shadowRoot.getElementById('msg').textContent = message;
    modal.classList.add('show'); 

    return new Promise((resolve) => {
      this.resolvePromise = resolve;
    });
  }

  hide(result = false) {
    const modal = this.shadowRoot.getElementById('modal');
    modal.classList.remove('show');
    
    setTimeout(() => {
      if (this.resolvePromise) {
        this.resolvePromise(result); 
        this.resolvePromise = null;
      }
    }, 300);
  }
}
customElements.define('fu-modal', FUModal);