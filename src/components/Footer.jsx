import styles from './Footer.module.css';

const footerColumns = [
  {
    title: 'About',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Shipping', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Returns', href: '#' },
    ],
  },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {footerColumns.map((column) => (
          <div key={column.title} className={styles.column}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className={styles.column}>
          <h4>Newsletter</h4>
          <div className={styles.newsletter}>
            <input type="email" placeholder="Email" />
            <button>Subscribe</button>
          </div>
          <p className={styles.newsletterNote}>Subscribe for exclusive deals</p>
        </div>
      </div>
      <div className={styles.copyright}>
        © 2026 TechStore. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;