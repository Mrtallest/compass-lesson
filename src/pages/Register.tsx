import  Container from "../components/Container";

const Register = () => {
  return (
    <Container>
      <h1>Student Registration</h1>

      <form>
        <input type="text" placeholder="Full Name" />
        <br /><br />
        <input type="email" placeholder="Email Address" />
        <br /><br />
        <input type="text" placeholder="Phone Number" />
        <br /><br />
        <button type="submit">Register</button>
      </form>
    </Container>
  );
};

export default Register;