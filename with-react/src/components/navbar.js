import Footer from './Footer';
const navbar = ({logoText}) => {
  return (
    <div>
      <div className="logo">{logoText}</div>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact us</li>
      </ul>
      <Footer/>
    </div>
  )
}

export default navbar
