import { useState } from "react";
import { Card } from "./components/Card";
import { Select } from "./components/Select";
import { Button } from "./components/Button";
import { Input } from "./components/Input";
import "./index.css";

export default function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  function handleAddExpense() {
    console.log("Despesa adicionada:", { title, amount });
  }

  return (
    <main className="min-h-screen w-full bg-gray-400 flex items-center justify-center p-4 font-primary">
      <div className="w-full max-w-lg">
        <Card className="flex flex-col gap-6">
          
          <div className="flex flex-col gap-2">
            <h1 className="text-heading-lg leading-heading-lg font-bold text-gray-100">
              Solicitação de reembolso
            </h1>
            <p className="text-body-md leading-body-md text-gray-200">
              Informe os dados da despesa para solicitar reembolso. A despesa
              será analisada e reembolsada em até 30 dias.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-label leading-label uppercase tracking-wider text-gray-200">
                Título da despesa
              </label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder=""
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <Select />

              <div className="flex flex-col gap-1.5">
                <label className="text-label leading-label uppercase tracking-wider text-gray-200">
                  Valor
                </label>
                <Input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0,00"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button onClick={handleAddExpense}>Adicionar despesa</Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  );
}