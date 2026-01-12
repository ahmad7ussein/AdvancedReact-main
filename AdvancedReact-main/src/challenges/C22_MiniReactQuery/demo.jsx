import Panel from "../../ui/Panel.jsx";
import useQuery from "../../hooks/useQuery.js";

function UserCard() {
  const { status, data, error, refetch } = useQuery(
    "user-1",
    () =>
      fetch("https://jsonplaceholder.typicode.com/users/1").then(res => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      }),
    { staleTime: 5000 }
  );

  if (status === "loading") return <p>Loading user...</p>;
  if (status === "error")
    return (
      <div>
        Error: {error?.message}
        <button onClick={refetch}>Retry</button>
      </div>
    );

  return (
    <div>
      <p>{data?.name}</p>
      <small>{data?.email}</small>
      <button onClick={refetch}>Refetch</button>
    </div>
  );
}

function CompanyCard() {
  const { status, data, error } = useQuery(
    "user-1",
    () =>
      fetch("https://jsonplaceholder.typicode.com/users/1").then(res => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      }),
    { staleTime: 5000 }
  );

  if (status === "loading") return <p>Loading company...</p>;
  if (status === "error") return <p>Error: {error?.message}</p>;
  return <p>Company: {data?.company?.name}</p>;
}

export default function MiniReactQueryDemo() {
  return (
    <Panel
      title="22. Mini React Query"
      requirements={[
        "Global cache shared",
        "Subscribers update on resolve",
        "staleTime support"
      ]}
    >
      <div className="card">
        <UserCard />
      </div>
      <div className="card">
        <CompanyCard />
      </div>
    </Panel>
  );
}
