const Footer = () => {
  return (
    <footer className="footer">
      <span>&copy; Hound Express. Todos los derechos reservados.</span>
      <span className="footer__with-icon">
        <span className="material-symbols-outlined footer__icon" aria-hidden>
          add_call
        </span>
        <small className="footer__item">+52(55) 4000 1920</small>
      </span>

      <span className="footer__with-icon">
        <span className="material-symbols-outlined footer__icon" aria-hidden>
          contact_mail
        </span>
        <small className="footer__item">sclientes1@hound-express.com</small>
      </span>

      <small className="footer__item">
        801 Union Pacific Blvd STE 6, Laredo, TX 78045, USA
      </small>
    </footer>
  )
}

export default Footer
