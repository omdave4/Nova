
import React, { useEffect, useState } from "react";
import { FaUsers, FaEnvelope, FaUser } from "react-icons/fa";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    function loadCustomers() {
      const users = JSON.parse(
        localStorage.getItem("novaUsers") || "[]"
      );

      setCustomers(users);
    }

    loadCustomers();

    window.addEventListener("storage", loadCustomers);
    window.addEventListener("novaUsersUpdated", loadCustomers);

    return () => {
      window.removeEventListener("storage", loadCustomers);
      window.removeEventListener("novaUsersUpdated", loadCustomers);
    };
  }, []);

  return (
    <div style={{
      marginTop: "40px",
      padding: "25px",
      background: "#fff",
      boxShadow: "0 5px 25px rgba(0,0,0,0.04)"
    }}>
      <div style={{ marginBottom: "25px" }}>
        <h2 style={{ color: "#17251f" }}>
          <FaUsers /> Customer Management
        </h2>

        <p style={{ color: "#888", fontSize: "13px" }}>
          View all registered customers.
        </p>
      </div>

      <div style={{
        background: "#f8f7f3",
        padding: "20px",
        marginBottom: "25px",
        display: "flex",
        alignItems: "center",
        gap: "15px"
      }}>
        <FaUsers style={{ fontSize: "30px", color: "#a17b4b" }} />

        <div>
          <span style={{ color: "#777", fontSize: "13px" }}>
            Total Registered Customers
          </span>
          <h2 style={{ color: "#17251f", margin: "5px 0" }}>
            {customers.length}
          </h2>
        </div>
      </div>

      {customers.length === 0 ? (
        <div style={{ textAlign: "center", padding: "35px" }}>
          <FaUsers style={{ fontSize: "35px", color: "#aaa" }} />
          <h3 style={{ marginTop: "12px", color: "#17251f" }}>
            No Customers Yet
          </h3>
          <p style={{ color: "#888" }}>
            Registered customers will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {customers.map((customer, index) => (
            <div
              key={customer.id || customer.email || index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px",
                border: "1px solid #eee",
                flexWrap: "wrap"
              }}
            >
              <div style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "#f1ece3",
                color: "#a17b4b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px"
              }}>
                <FaUser />
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{
                  color: "#17251f",
                  fontSize: "15px",
                  marginBottom: "5px"
                }}>
                  {customer.name || "Customer"}
                </h3>

                <p style={{
                  color: "#888",
                  fontSize: "13px",
                  display: "flex",
                  alignItems: "center",
                  gap: "7px"
                }}>
                  <FaEnvelope />
                  {customer.email}
                </p>
              </div>

              <span style={{
                fontSize: "12px",
                color: "#26965A",
                background: "#eaf6ee",
                padding: "7px 12px"
              }}>
                Registered
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminCustomers;
