export const Button = ({ onClick }) => {
  const button = document.querySelector(".reactButton");

  button.addEventListener("click", onClick);
  return (
    <>
      <button className="reactButton">I print stuff in the console</button>
    </>
  );
};
