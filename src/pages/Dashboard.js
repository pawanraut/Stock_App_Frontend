import React, { useState } from "react";
import { buyOrder, sellOrder, modifyOrder, getOrders } from "../Api/OrderApi";

function Dashboard({ accessToken }) {
  const [orderResp, setOrderResp] = useState(null);
  const [orders, setOrders] = useState([]);
  const [price, setPrice] = useState(7.89);  
  const [quantity, setQuantity] = useState(1);

  const buyShare = async () => {
    const data = await buyOrder("IDEA", quantity, price);
    setOrderResp(data);
    fetchOrders();
  };

  const sellShare = async () => {
    const data = await sellOrder("IDEA", quantity, price);
    setOrderResp(data);
    fetchOrders();
  };

  const modifyShare = async () => {
    if (orders.length === 0) {
      alert("No order to modify. Place order first.");
      return;
    }
    const orderId = orders[0].order_id;
    const data = await modifyOrder(orderId, quantity, price);
    setOrderResp(data);
    fetchOrders();
  };

  const fetchOrders = async () => {
    const data = await getOrders();
    setOrders(data.orders || []);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Trading Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <input type="number" value={quantity} min="1" onChange={e => setQuantity(parseInt(e.target.value))} />
        <input type="number" value={price} step="0.05" onChange={e => setPrice(parseFloat(e.target.value))} />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={buyShare} style={{ marginRight: "10px" }}>Buy IDEA Share</button>
        <button onClick={sellShare} style={{ marginRight: "10px" }}>Sell IDEA Share</button>
        <button onClick={modifyShare} style={{ marginRight: "10px" }}>Modify First Order</button>
        <button onClick={fetchOrders}>Get All Orders</button>
      </div>

      {orderResp && (
        <div>
          <h3>Order Response</h3>
          <pre>{JSON.stringify(orderResp, null, 2)}</pre>
        </div>
      )}

      {orders.length > 0 && (
        <div>
          <h3>All Orders</h3>
          <pre>{JSON.stringify(orders, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
