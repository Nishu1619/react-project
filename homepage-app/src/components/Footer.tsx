export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <a className="logo" href="#">Brand</a>
        <p>{`© ${new Date().getFullYear()} Brand. All rights reserved.`}</p>
      </div>
    </footer>
  );
}
