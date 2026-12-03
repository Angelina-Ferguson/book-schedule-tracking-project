class NewAccountModal extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.render();
    }
    render () {
        this.innerHTML = `
        <div id="overlay">
        <div id="modal-content" class="screen-centered">
            <table>
            <tr>
                <td><h3>Create a New Account</h3></td><td><input type="button" value="X" name="close" class="align-end"></td>
            </tr>
            </table>
            <p>Enter a username, password, and email.</p>
            <input type="text" placeholder="Email" name="Email"/>
            <input type="text" placeholder="Username" name="Username"/>
            <input type="text" placeholder="Password" name="Password" />
            <input type="submit" name="create-account" value="Create Account">   
        </div>
        </div>
        `;
    }
}

customElements.define('new-account-modal', NewAccountModal);