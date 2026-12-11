import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!res.ok) return null;
    const total = Number(res.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await getTotalContents();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confetti />
      <h1>Em construção</h1>
      <p style={{ maxWidth: "40rem", fontSize: "1.25rem" }}>
        Estamos neste exato momento reconstruindo o Tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      {total !== null && (
        <p style={{ fontSize: "1.1rem" }}>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </p>
      )}
      <a href="https://www.tabnews.com.br" target="_blank" rel="noopener noreferrer">
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
