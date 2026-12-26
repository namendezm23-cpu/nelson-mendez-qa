export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usuario = page.getByPlaceholder('Username');
    this.clave = page.getByPlaceholder('Password');
    this.botonLogin = page.getByRole('button', { name: 'Login' });
    this.mensajeError = page.locator('[data-test="error"]');
  }

  async abrir() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async iniciarSesion(usuario, clave) {
    await this.usuario.fill(usuario);
    await this.clave.fill(clave);
    await this.botonLogin.click();
  }
}