import { useEffect, useState } from "react";
import "./App.css";
import { Categories } from "./components/Categories";
import { Header } from "./components/Header";
import { Stat } from "./components/Stat";
import type { ResponseDto } from "./types/interfaces";
import api from "./utils/httpClient";

function App() {
  const [dataSource, setDataSource] = useState<ResponseDto[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const fetchData = async () => {
    try {
      const response = await api.get("/ping?nocache=" + Date.now());
      const data = (await response.json()) as ResponseDto[];
      setDataSource(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const filterByCategory = (category: string | null): ResponseDto[] => {
    if (!category || category === "all") {
      return dataSource;
    }
    if (!category || category === "only-online") {
      return dataSource.filter((item) => item?.stats?.at(-1)?.status === 200);
    }

    return dataSource?.filter((item) =>
      item.target?.category?.includes(category),
    );
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    fetchData();

    const intervalId = setInterval(fetchData, 60_000);

    return () => clearInterval(intervalId);
  }, []);

  const filteredData = filterByCategory(selectedCategory);
  const online = filteredData.filter(
    (item) => item?.stats?.at(-1)?.status === 200,
  ).length;

  return (
    <>
      <Header onPressRefresh={() => fetchData()} />
      <section id="bottom-box">
        <div id="status-box">
          <p>Stat</p>
          <div className="service-container">
            <div className="service">
              <div className="title">Service:</div>
              <div className="value">{filteredData.length}</div>
            </div>
            <div className="service">
              <div className="title">Online:</div>
              <div className="value">{online}</div>
            </div>
          </div>
        </div>
        <div id="social">
          <p>Category</p>

          <Categories
            data={dataSource}
            onPressCategory={(value) => setSelectedCategory(value)}
          />
        </div>
      </section>

      <section id="center">
        {filteredData.map((item) => (
          <Stat key={item.target.fileName} data={item} />
        ))}
      </section>

      <section id="footer">
        <span>
          Made with sorrow and grief during the internet blackout from Iran
        </span>
      </section>
    </>
  );
}

export default App;
