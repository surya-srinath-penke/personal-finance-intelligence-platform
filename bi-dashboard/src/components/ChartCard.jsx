import React from "react";
import { Card } from "antd";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

const ChartCard = ({ title, data }) => (
  <Card
    title={title}
    bordered={false}
    style={{ borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)", marginBottom: "20px" }}
  >
    <LineChart width={350} height={200} data={data}>
      <Line type="monotone" dataKey="value" stroke="#1677ff" strokeWidth={2} />
      <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
    </LineChart>
  </Card>
);

export default ChartCard;
