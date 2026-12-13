import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import Page from "../components/Page";

const Home: React.FC = () => {
  const handleLoginSuccess = (credentialResponse: any) => {
    console.log("Login Success:", credentialResponse);

    const idToken = credentialResponse.credential;

    fetch("http://localhost:3000/auth/google", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id_token: idToken }),
    }).catch((error) => console.error("failed git gud:", error));
  };

  const handleLoginFailure = () => {
    console.log("Login Failed");
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <Page title="Journaling" centered>
        <div className="page-head">
          <h1>Journaling</h1>
          <p>Sign in with Google to start journaling.</p>
        </div>
        <GoogleLogin
          onSuccess={handleLoginSuccess}
          onError={handleLoginFailure}
        />
      </Page>
    </GoogleOAuthProvider>
  );
};

export default Home;
