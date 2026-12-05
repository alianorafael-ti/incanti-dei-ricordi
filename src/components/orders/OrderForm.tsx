"use client";
import type { FormEvent } from "react";
import type { ProdutoPersonalizavel } from "@/data/personalizacao/produtos";
import { MessageCircle } from "lucide-react";
import styles from "./OrderForm.module.css";

interface OrderFormProps {
  produto: ProdutoPersonalizavel;
}

export default function OrderForm({
  produto,
}: OrderFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const dados = new FormData(event.currentTarget);

    const campo = (nome: string) =>
      String(dados.get(nome) || "").trim() || "Não informado";

    const dataEntrega = campo("dataEntrega");

    const mensagem = [
      "*INCANTO DEI RICORDI*",
      "_Solicitação de personalização_",
      "",
      `*Produto:* ${produto.title}`,
      `*Valor inicial:* ${produto.price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })}`,
      "",
      "*DADOS DO CLIENTE*",
      `Nome: ${campo("nome")}`,
      `WhatsApp: ${campo("whatsapp")}`,
      "",
      "*SOBRE A HOMENAGEM*",
      `Homenageado: ${campo("homenageado")}`,
      `Ocasião: ${campo("ocasiao")}`,
      "",
      "*PERSONALIZAÇÃO*",
      `Elaboração: ${campo("tipoMensagem")}`,
      `Mensagem: ${campo("mensagem")}`,
      ...(produto.allowsPhotos
        ? [`Fotografias: ${campo("fotos")}`]
        : []),
      ...(produto.allowsMusic
        ? [`Trilha sonora: ${campo("musica")}`]
        : []),
      "",
      "*INFORMAÇÕES ADICIONAIS*",
      `Entrega desejada: ${
        dataEntrega === "Não informado"
          ? dataEntrega
          : dataEntrega.split("-").reverse().join("/")
      }`,
      `Observações: ${campo("observacoes")}`,
      "",
      "Aguardo o contato para finalizar minha encomenda.",
    ].join("\n");

    const telefone = "5511964545706";

    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
  className={styles.form}
  onSubmit={handleSubmit}
>
      <h2>Conte-nos sua história</h2>

      <p>
        Cada lembrança é única. Preencha as informações
        abaixo para criarmos uma experiência especial.
      </p>

      <fieldset>
        <legend>Seus dados</legend>

        <label htmlFor="nome">Seu nome</label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          required
        />

        <label htmlFor="whatsapp">Seu WhatsApp</label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          placeholder="(11) 99999-9999"
          required
        />
      </fieldset>

      <fieldset>
        <legend>Sobre a homenagem</legend>

        <label htmlFor="homenageado">
          Nome do homenageado
        </label>
        <input
          id="homenageado"
          name="homenageado"
          type="text"
          required
        />

        <label htmlFor="ocasiao">
          Qual é a ocasião?
        </label>
        <select id="ocasiao" name="ocasiao" required>
          <option value="">Selecione uma opção</option>
          <option value="Aniversário">Aniversário</option>
          <option value="Amizade">Amizade</option>
          <option value="Gratidão">Gratidão</option>
          <option value="Amor">Amor</option>
          <option value="Formatura">Formatura</option>
          <option value="Natal">Natal</option>
          <option value="Outra ocasião">Outra ocasião</option>
        </select>
      </fieldset>
      <fieldset>
  <legend>Sua história</legend>

  <label htmlFor="tipoMensagem">
    Como deseja preparar sua mensagem?
  </label>

  <select
    id="tipoMensagem"
    name="tipoMensagem"
    required
  >
    <option value="">Selecione uma opção</option>
    <option value="Já tenho meu texto">
      Já tenho meu texto
    </option>
    <option value="Preciso de ajuda para elaborar meu texto">
      Preciso de ajuda para elaborar meu texto
    </option>
  </select>

  <label htmlFor="mensagem">
    Sua mensagem ou história
  </label>

  <textarea
    id="mensagem"
    name="mensagem"
    rows={6}
    placeholder="Conte-nos um pouco sobre a pessoa, os momentos especiais ou a mensagem que deseja transmitir..."
  />

  {produto.allowsPhotos && (
    <>
      <label htmlFor="fotos">
        Deseja incluir fotografias?
      </label>

      <select id="fotos" name="fotos" required>
        <option value="">Selecione uma opção</option>
        <option value="Sim">Sim</option>
        <option value="Não">Não</option>
      </select>

      <small>
        As fotografias poderão ser enviadas pelo WhatsApp
        durante o atendimento.
      </small>
    </>
  )}

  {produto.allowsMusic && (
    <>
      <label htmlFor="musica">
        Preferência de trilha sonora
      </label>

      <input
        id="musica"
        name="musica"
        type="text"
        placeholder="Nome da música ou estilo musical"
      />

      <small>
        A escolha da trilha sonora será confirmada
        durante o atendimento.
      </small>
    </>
  )}
</fieldset>
<fieldset>
  <legend>Finalizar encomenda</legend>

  <label htmlFor="dataEntrega">
    Data desejada de entrega
  </label>

  <input
    id="dataEntrega"
    name="dataEntrega"
    type="date"
  />

  <small>
    O prazo de entrega será confirmado durante
    o atendimento.
  </small>

  <label htmlFor="observacoes">
    Observações adicionais
  </label>

  <textarea
    id="observacoes"
    name="observacoes"
    rows={4}
    placeholder="Algum detalhe especial que devemos considerar?"
  />
</fieldset>

<button type="submit">
  <MessageCircle size={22} aria-hidden="true" />
  <span>Enviar encomenda pelo WhatsApp</span>
</button>

<small>
  O envio deste formulário não implica compromisso
  de compra. Os detalhes, valores e prazos serão
  confirmados durante o atendimento.
</small>
    </form>
  );
}