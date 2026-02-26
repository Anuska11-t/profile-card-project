import classes from "./Footer.module.css";

function Footer() {
  const date = new Date();

  const curentYear = date.getFullYear();

  const copyRightYear = 2026;
  
  return <footer className={classes.footer}>Copyright {copyRightYear}</footer>;
}

export default Footer;
