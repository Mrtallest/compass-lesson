type Props = {
  children: React.ReactNode;
};

const Container = ({ children }: Props) => {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      {children}
    </div>
  );
};

export default Container;