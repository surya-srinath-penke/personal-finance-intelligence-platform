import React from "react";
import { Card, Typography } from "antd";

const { Title } = Typography;

const HomePage = () => {
  // Sample data arrays
  const recentCharts = [1, 2, 3, 4, 5]; // 1-5 items
  const smartInsights = [1, 2, 3]; // 1-3 items
  const pinnedItems = Array.from({ length: 8 }, (_, i) => i + 1); // multiple pinned charts

  const cardWidth = 400; // exact width for 2 visible in viewport if container ~840px

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* 1️⃣ Recent Views Horizontal Scroll */}
      <div>
        <Title level={4}>Recent Views</Title>
        <div
          style={{
            display: "flex",
            gap: "16px",
            overflowX: recentCharts.length > 2 ? "auto" : "hidden",
            paddingBottom: "8px",
          }}
        >
          {recentCharts.slice(0, 5).map((item, idx) => (
            <Card
              key={idx}
              style={{
                minWidth: `${cardWidth}px`,
                flex: "0 0 auto",
                height: "240px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: "bold",
              }}
              title={`Chart ${item}`}
            >
              Placeholder Chart
            </Card>
          ))}
        </div>
      </div>

      {/* 2️⃣ Smart Insights Horizontal Scroll */}
      <div>
        <Title level={4}>Smart Insights</Title>
        <div
          style={{
            display: "flex",
            gap: "16px",
            overflowX: smartInsights.length > 2 ? "auto" : "hidden",
            paddingBottom: "8px",
          }}
        >
          {smartInsights.map((item, idx) => (
            <Card
              key={idx}
              style={{
                minWidth: `${cardWidth}px`,
                flex: "0 0 auto",
                height: "240px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: "bold",
              }}
              title={`Insight ${item}`}
              hoverable
            >
              Placeholder Insight
            </Card>
          ))}
        </div>
      </div>

      {/* 3️⃣ Pinned Items Grid */}
      <div>
        <Title level={4}>Pinned Items</Title>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)", // exactly 2 items per row
            gap: "16px",
            maxHeight: "600px",
            overflowY: "auto",
            paddingRight: "8px",
          }}
        >
          {pinnedItems.map((item, idx) => (
            <Card
              key={idx}
              style={{
                height: "240px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: "bold",
              }}
              title={`Pinned Chart ${item}`}
              hoverable
            >
              Placeholder Pinned Chart
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
