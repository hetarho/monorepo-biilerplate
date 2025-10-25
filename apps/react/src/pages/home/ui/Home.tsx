import { MyEntityUi } from "@/entities";
import { useContainer } from "../hooks";

export const Home = () => {
  const { myEntityData, myEntityLoading, myEntityError } = useContainer();

  return (
    <div>
      <h1>Home</h1>
      {myEntityLoading && <p>Loading...</p>}
      {myEntityError && <p>Error</p>}
      {!myEntityLoading && !myEntityError && myEntityData && (
        <MyEntityUi
          id={myEntityData?.id}
          name={myEntityData?.name}
          age={myEntityData?.age}
          type={myEntityData?.type}
        />
      )}
    </div>
  );
};
