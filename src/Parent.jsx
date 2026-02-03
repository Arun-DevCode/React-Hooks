import DataProvider from "./context/dataProvider";
import CompA from "./CompA";

function Parent() {

  return (
    <DataProvider>
      <CompA />
    </DataProvider>
  );
}

export default Parent;
