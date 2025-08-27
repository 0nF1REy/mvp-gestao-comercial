"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pencil, Trash2, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

type Supplier = {
  id: number;
  nome: string;
  nomeFantasia?: string;
  email: string;
  telefone: string;
  cnpj: string;
  inscricaoEstadual?: string;
  site?: string;
  endereco: string;
  cidade: string;
  estado: string;
  cep: string;
  status: string;
};

const mockSuppliers: Supplier[] = [
  {
    id: 1,
    nome: "Empresa 1 LTDA",
    nomeFantasia: "Fantasia 1",
    email: "contato1@empresa1.com",
    telefone: "(11) 99999-9999",
    cnpj: "00.000.001/0001-01",
    inscricaoEstadual: "0000000001",
    site: "https://www.empresa1.com",
    endereco: "Rua das Flores, 123",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01234-567",
    status: "Ativo",
  },
  {
    id: 2,
    nome: "Empresa 2 LTDA",
    nomeFantasia: "Fantasia 2",
    email: "contato2@empresa2.com",
    telefone: "(21) 98888-8888",
    cnpj: "00.000.002/0001-02",
    inscricaoEstadual: "0000000002",
    site: "https://www.empresa2.com",
    endereco: "Avenida Central, 456",
    cidade: "Rio de Janeiro",
    estado: "RJ",
    cep: "12345-678",
    status: "Ativo",
  },
  {
    id: 3,
    nome: "Empresa 3 LTDA",
    nomeFantasia: "Fantasia 3",
    email: "contato3@empresa3.com",
    telefone: "(31) 97777-7777",
    cnpj: "00.000.003/0001-03",
    inscricaoEstadual: "0000000003",
    site: "https://www.empresa3.com",
    endereco: "Rua das Palmeiras, 789",
    cidade: "Belo Horizonte",
    estado: "MG",
    cep: "23456-789",
    status: "Ativo",
  },
  {
    id: 4,
    nome: "Empresa 4 LTDA",
    nomeFantasia: "Fantasia 4",
    email: "contato4@empresa4.com",
    telefone: "(41) 96666-6666",
    cnpj: "00.000.004/0001-04",
    inscricaoEstadual: "0000000004",
    site: "https://www.empresa4.com",
    endereco: "Rua das Araucárias, 321",
    cidade: "Curitiba",
    estado: "PR",
    cep: "34567-890",
    status: "Inativo",
  },
  {
    id: 5,
    nome: "Empresa 5 LTDA",
    nomeFantasia: "Fantasia 5",
    email: "contato5@empresa5.com",
    telefone: "(51) 95555-5555",
    cnpj: "00.000.005/0001-05",
    inscricaoEstadual: "0000000005",
    site: "https://www.empresa5.com",
    endereco: "Avenida do Comércio, 111",
    cidade: "Porto Alegre",
    estado: "RS",
    cep: "45678-901",
    status: "Ativo",
  },
  {
    id: 6,
    nome: "Empresa 6 LTDA",
    nomeFantasia: "Fantasia 6",
    email: "contato6@empresa6.com",
    telefone: "(85) 94444-4444",
    cnpj: "00.000.006/0001-06",
    inscricaoEstadual: "0000000006",
    site: "https://www.empresa6.com",
    endereco: "Rua das Praias, 222",
    cidade: "Fortaleza",
    estado: "CE",
    cep: "56789-012",
    status: "Ativo",
  },
  {
    id: 7,
    nome: "Empresa 7 LTDA",
    nomeFantasia: "Fantasia 7",
    email: "contato7@empresa7.com",
    telefone: "(71) 93333-3333",
    cnpj: "00.000.007/0001-07",
    inscricaoEstadual: "0000000007",
    site: "https://www.empresa7.com",
    endereco: "Avenida Atlântica, 333",
    cidade: "Salvador",
    estado: "BA",
    cep: "67890-123",
    status: "Ativo",
  },
  {
    id: 8,
    nome: "Empresa 8 LTDA",
    nomeFantasia: "Fantasia 8",
    email: "contato8@empresa8.com",
    telefone: "(62) 92222-2222",
    cnpj: "00.000.008/0001-08",
    inscricaoEstadual: "0000000008",
    site: "https://www.empresa8.com",
    endereco: "Rua Goiás, 444",
    cidade: "Goiânia",
    estado: "GO",
    cep: "78901-234",
    status: "Inativo",
  },
  {
    id: 9,
    nome: "Empresa 9 LTDA",
    nomeFantasia: "Fantasia 9",
    email: "contato9@empresa9.com",
    telefone: "(98) 91111-1111",
    cnpj: "00.000.009/0001-09",
    inscricaoEstadual: "0000000009",
    site: "https://www.empresa9.com",
    endereco: "Avenida Maranhão, 555",
    cidade: "São Luís",
    estado: "MA",
    cep: "89012-345",
    status: "Ativo",
  },
  {
    id: 10,
    nome: "Empresa 10 LTDA",
    nomeFantasia: "Fantasia 10",
    email: "contato10@empresa10.com",
    telefone: "(91) 90000-0000",
    cnpj: "00.000.010/0001-10",
    inscricaoEstadual: "0000000010",
    site: "https://www.empresa10.com",
    endereco: "Rua Pará, 666",
    cidade: "Belém",
    estado: "PA",
    cep: "90123-456",
    status: "Ativo",
  },
  {
    id: 11,
    nome: "Empresa 11 LTDA",
    nomeFantasia: "Fantasia 11",
    email: "contato11@empresa11.com",
    telefone: "(82) 98888-1111",
    cnpj: "00.000.011/0001-11",
    inscricaoEstadual: "0000000011",
    site: "https://www.empresa11.com",
    endereco: "Rua das Palmeiras, 101",
    cidade: "Maceió",
    estado: "AL",
    cep: "91234-567",
    status: "Ativo",
  },
  {
    id: 12,
    nome: "Empresa 12 LTDA",
    nomeFantasia: "Fantasia 12",
    email: "contato12@empresa12.com",
    telefone: "(95) 97777-2222",
    cnpj: "00.000.012/0001-12",
    inscricaoEstadual: "0000000012",
    site: "https://www.empresa12.com",
    endereco: "Avenida das Nações, 202",
    cidade: "Boa Vista",
    estado: "RR",
    cep: "92345-678",
    status: "Ativo",
  },
  {
    id: 13,
    nome: "Empresa 13 LTDA",
    nomeFantasia: "Fantasia 13",
    email: "contato13@empresa13.com",
    telefone: "(69) 96666-3333",
    cnpj: "00.000.013/0001-13",
    inscricaoEstadual: "0000000013",
    site: "https://www.empresa13.com",
    endereco: "Rua das Andorinhas, 303",
    cidade: "Porto Velho",
    estado: "RO",
    cep: "93456-789",
    status: "Inativo",
  },
  {
    id: 14,
    nome: "Empresa 14 LTDA",
    nomeFantasia: "Fantasia 14",
    email: "contato14@empresa14.com",
    telefone: "(63) 95555-4444",
    cnpj: "00.000.014/0001-14",
    inscricaoEstadual: "0000000014",
    site: "https://www.empresa14.com",
    endereco: "Avenida Tocantins, 404",
    cidade: "Palmas",
    estado: "TO",
    cep: "94567-890",
    status: "Ativo",
  },
  {
    id: 15,
    nome: "Empresa 15 LTDA",
    nomeFantasia: "Fantasia 15",
    email: "contato15@empresa15.com",
    telefone: "(68) 94444-5555",
    cnpj: "00.000.015/0001-15",
    inscricaoEstadual: "0000000015",
    site: "https://www.empresa15.com",
    endereco: "Rua Acre, 505",
    cidade: "Rio Branco",
    estado: "AC",
    cep: "95678-901",
    status: "Ativo",
  },
  {
    id: 16,
    nome: "Empresa 16 LTDA",
    nomeFantasia: "Fantasia 16",
    email: "contato16@empresa16.com",
    telefone: "(92) 93333-6666",
    cnpj: "00.000.016/0001-16",
    inscricaoEstadual: "0000000016",
    site: "https://www.empresa16.com",
    endereco: "Avenida Amazônia, 606",
    cidade: "Manaus",
    estado: "AM",
    cep: "96789-012",
    status: "Ativo",
  },
  {
    id: 17,
    nome: "Empresa 17 LTDA",
    nomeFantasia: "Fantasia 17",
    email: "contato17@empresa17.com",
    telefone: "(27) 92222-7777",
    cnpj: "00.000.017/0001-17",
    inscricaoEstadual: "0000000017",
    site: "https://www.empresa17.com",
    endereco: "Rua Vitória, 707",
    cidade: "Vitória",
    estado: "ES",
    cep: "97890-123",
    status: "Ativo",
  },
  {
    id: 18,
    nome: "Empresa 18 LTDA",
    nomeFantasia: "Fantasia 18",
    email: "contato18@empresa18.com",
    telefone: "(53) 91111-8888",
    cnpj: "00.000.018/0001-18",
    inscricaoEstadual: "0000000018",
    site: "https://www.empresa18.com",
    endereco: "Avenida Pelotas, 808",
    cidade: "Pelotas",
    estado: "RS",
    cep: "98901-234",
    status: "Inativo",
  },
  {
    id: 19,
    nome: "Empresa 19 LTDA",
    nomeFantasia: "Fantasia 19",
    email: "contato19@empresa19.com",
    telefone: "(84) 90000-9999",
    cnpj: "00.000.019/0001-19",
    inscricaoEstadual: "0000000019",
    site: "https://www.empresa19.com",
    endereco: "Rua Natal, 909",
    cidade: "Natal",
    estado: "RN",
    cep: "99012-345",
    status: "Ativo",
  },
  {
    id: 20,
    nome: "Empresa 20 LTDA",
    nomeFantasia: "Fantasia 20",
    email: "contato20@empresa20.com",
    telefone: "(79) 98888-0000",
    cnpj: "00.000.020/0001-20",
    inscricaoEstadual: "0000000020",
    site: "https://www.empresa20.com",
    endereco: "Avenida Aracaju, 1010",
    cidade: "Aracaju",
    estado: "SE",
    cep: "90123-456",
    status: "Ativo",
  },
  {
    id: 21,
    nome: "Empresa 21 LTDA",
    nomeFantasia: "Fantasia 21",
    email: "contato21@empresa21.com",
    telefone: "(31) 97777-1234",
    cnpj: "00.000.021/0001-21",
    inscricaoEstadual: "0000000021",
    site: "https://www.empresa21.com",
    endereco: "Rua Ouro Preto, 1111",
    cidade: "Belo Horizonte",
    estado: "MG",
    cep: "91234-111",
    status: "Ativo",
  },
  {
    id: 22,
    nome: "Empresa 22 LTDA",
    nomeFantasia: "Fantasia 22",
    email: "contato22@empresa22.com",
    telefone: "(47) 98888-2222",
    cnpj: "00.000.022/0001-22",
    inscricaoEstadual: "0000000022",
    site: "https://www.empresa22.com",
    endereco: "Avenida Blumenau, 1212",
    cidade: "Blumenau",
    estado: "SC",
    cep: "92345-222",
    status: "Ativo",
  },
  {
    id: 23,
    nome: "Empresa 23 LTDA",
    nomeFantasia: "Fantasia 23",
    email: "contato23@empresa23.com",
    telefone: "(65) 97777-3333",
    cnpj: "00.000.023/0001-23",
    inscricaoEstadual: "0000000023",
    site: "https://www.empresa23.com",
    endereco: "Rua Cuiabá, 1313",
    cidade: "Cuiabá",
    estado: "MT",
    cep: "93456-333",
    status: "Ativo",
  },
  {
    id: 24,
    nome: "Empresa 24 LTDA",
    nomeFantasia: "Fantasia 24",
    email: "contato24@empresa24.com",
    telefone: "(66) 96666-4444",
    cnpj: "00.000.024/0001-24",
    inscricaoEstadual: "0000000024",
    site: "https://www.empresa24.com",
    endereco: "Avenida Sinop, 1414",
    cidade: "Sinop",
    estado: "MT",
    cep: "94567-444",
    status: "Inativo",
  },
  {
    id: 25,
    nome: "Empresa 25 LTDA",
    nomeFantasia: "Fantasia 25",
    email: "contato25@empresa25.com",
    telefone: "(67) 95555-5555",
    cnpj: "00.000.025/0001-25",
    inscricaoEstadual: "0000000025",
    site: "https://www.empresa25.com",
    endereco: "Rua Campo Grande, 1515",
    cidade: "Campo Grande",
    estado: "MS",
    cep: "95678-555",
    status: "Ativo",
  },
  {
    id: 26,
    nome: "Empresa 26 LTDA",
    nomeFantasia: "Fantasia 26",
    email: "contato26@empresa26.com",
    telefone: "(86) 94444-6666",
    cnpj: "00.000.026/0001-26",
    inscricaoEstadual: "0000000026",
    site: "https://www.empresa26.com",
    endereco: "Avenida Teresina, 1616",
    cidade: "Teresina",
    estado: "PI",
    cep: "96789-666",
    status: "Ativo",
  },
  {
    id: 27,
    nome: "Empresa 27 LTDA",
    nomeFantasia: "Fantasia 27",
    email: "contato27@empresa27.com",
    telefone: "(94) 93333-7777",
    cnpj: "00.000.027/0001-27",
    inscricaoEstadual: "0000000027",
    site: "https://www.empresa27.com",
    endereco: "Rua Marabá, 1717",
    cidade: "Marabá",
    estado: "PA",
    cep: "97890-777",
    status: "Ativo",
  },
  {
    id: 28,
    nome: "Empresa 28 LTDA",
    nomeFantasia: "Fantasia 28",
    email: "contato28@empresa28.com",
    telefone: "(48) 92222-8888",
    cnpj: "00.000.028/0001-28",
    inscricaoEstadual: "0000000028",
    site: "https://www.empresa28.com",
    endereco: "Avenida Florianópolis, 1818",
    cidade: "Florianópolis",
    estado: "SC",
    cep: "98901-888",
    status: "Ativo",
  },
  {
    id: 29,
    nome: "Empresa 29 LTDA",
    nomeFantasia: "Fantasia 29",
    email: "contato29@empresa29.com",
    telefone: "(35) 91111-9999",
    cnpj: "00.000.029/0001-29",
    inscricaoEstadual: "0000000029",
    site: "https://www.empresa29.com",
    endereco: "Rua Pouso Alegre, 1919",
    cidade: "Pouso Alegre",
    estado: "MG",
    cep: "99012-999",
    status: "Ativo",
  },
  {
    id: 30,
    nome: "Empresa 30 LTDA",
    nomeFantasia: "Fantasia 30",
    email: "contato30@empresa30.com",
    telefone: "(19) 90000-3030",
    cnpj: "00.000.030/0001-30",
    inscricaoEstadual: "0000000030",
    site: "https://www.empresa30.com",
    endereco: "Avenida Campinas, 2020",
    cidade: "Campinas",
    estado: "SP",
    cep: "90123-030",
    status: "Ativo",
  },
];

type SortConfig = {
  key: keyof Supplier;
  direction: "asc" | "desc" | null;
};

export default function FornecedoresPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [entriesPerPage, setEntriesPerPage] = useState<number>(10);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: "nome",
    direction: null,
  });

  const handleDelete = (id: number) => {
    setSuppliers((prev) => prev.filter((supplier) => supplier.id !== id));
  };

  const handleSort = (key: keyof Supplier) => {
    let direction: "asc" | "desc" | null = "asc";

    if (sortConfig.key === key) {
      if (sortConfig.direction === "asc") {
        direction = "desc";
      } else if (sortConfig.direction === "desc") {
        direction = null;
      }
    }

    setSortConfig({ key, direction });
    setCurrentPage(1);
  };

  const getSortIcon = (columnKey: keyof Supplier) => {
    if (sortConfig.key !== columnKey || sortConfig.direction === null) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }

    return sortConfig.direction === "asc" ? (
      <ArrowUp className="w-4 h-4 text-blue-600" />
    ) : (
      <ArrowDown className="w-4 h-4 text-blue-600" />
    );
  };

  // Filtra fornecedores com base no termo de pesquisa
  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.nomeFantasia?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.cnpj.includes(searchTerm) ||
      supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedSuppliers = [...filteredSuppliers].sort((a, b) => {
    if (sortConfig.direction === null) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (!aValue && !bValue) return 0;
    if (!aValue) return sortConfig.direction === "asc" ? 1 : -1;
    if (!bValue) return sortConfig.direction === "asc" ? -1 : 1;

    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();

    if (sortConfig.direction === "asc") {
      return aStr.localeCompare(bStr, "pt-BR");
    } else {
      return bStr.localeCompare(aStr, "pt-BR");
    }
  });

  // Calcula os índices e páginas para a paginação
  const totalPages = Math.ceil(sortedSuppliers.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const displayedSuppliers = sortedSuppliers.slice(startIndex, endIndex);

  // Reinicia para a primeira página ao alterar pesquisa ou quantidade de entradas
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleEntriesPerPageChange = (value: string) => {
    setEntriesPerPage(parseInt(value));
    setCurrentPage(1);
  };

  return (
    <div className="w-full">
      <Card className="w-full">
        <CardHeader>
          <h1 className="text-2xl font-bold text-gray-900">Fornecedores</h1>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="list" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="list">Lista</TabsTrigger>
              <TabsTrigger value="registration">Cadastro</TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="mt-6">
              <div className="space-y-4">
                <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <span className="text-sm font-medium">Mostrar</span>
                    <Select
                      value={entriesPerPage.toString()}
                      onValueChange={handleEntriesPerPageChange}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="100">100</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm font-medium">entradas</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 sm:justify-end">
                    <span className="text-sm font-medium">Pesquisar:</span>
                    <Input
                      type="text"
                      placeholder="Digite o termo de busca..."
                      value={searchTerm}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader className="bg-[#4b49ac]">
                      <TableRow>
                        <TableHead
                          className="cursor-pointer hover:bg-[#7d7bbe] select-none text-white font-semibold"
                          onClick={() => handleSort("nome")}
                        >
                          <div className="flex items-center justify-between">
                            <span>Razão Social</span>
                            {getSortIcon("nome")}
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-[#7d7bbe] select-none text-white font-semibold"
                          onClick={() => handleSort("nomeFantasia")}
                        >
                          <div className="flex items-center justify-between text-white font-semibold">
                            <span>Nome Fantasia</span>
                            {getSortIcon("nomeFantasia")}
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-[#7d7bbe] select-none text-white font-semibold"
                          onClick={() => handleSort("cnpj")}
                        >
                          <div className="flex items-center justify-between">
                            <span>CNPJ</span>
                            {getSortIcon("cnpj")}
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-[#7d7bbe] select-none text-white font-semibold"
                          onClick={() => handleSort("inscricaoEstadual")}
                        >
                          <div className="flex items-center justify-between">
                            <span>Inscrição Estadual</span>
                            {getSortIcon("inscricaoEstadual")}
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-[#7d7bbe] select-none text-white font-semibold"
                          onClick={() => handleSort("email")}
                        >
                          <div className="flex items-center justify-between">
                            <span>E-mail</span>
                            {getSortIcon("email")}
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-[#7d7bbe] select-none text-white font-semibold"
                          onClick={() => handleSort("site")}
                        >
                          <div className="flex items-center justify-between">
                            <span>Site</span>
                            {getSortIcon("site")}
                          </div>
                        </TableHead>
                        <TableHead className="hover:bg-[#7d7bbe] select-none text-white font-semibold">
                          Opções
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayedSuppliers.map((supplier) => (
                        <TableRow key={supplier.id}>
                          <TableCell className="font-medium">
                            {supplier.nome}
                          </TableCell>
                          <TableCell>{supplier.nomeFantasia || "-"}</TableCell>
                          <TableCell>{supplier.cnpj}</TableCell>
                          <TableCell>
                            {supplier.inscricaoEstadual || "-"}
                          </TableCell>
                          <TableCell>{supplier.email}</TableCell>
                          <TableCell>{supplier.site || "-"}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(supplier.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="default"
                                size="sm"
                                onClick={() => {}}
                                className="bg-green-600 hover:bg-green-700 text-white"
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex flex-col gap-4 mt-4 sm:flex-row sm:justify-between sm:items-center">
                  <span className="text-sm text-gray-600 text-center sm:text-left">
                    Mostrando entradas de{" "}
                    {sortedSuppliers.length === 0 ? 0 : startIndex + 1} a{" "}
                    {Math.min(endIndex, sortedSuppliers.length)} de{" "}
                    {sortedSuppliers.length}
                  </span>

                  <div className="flex justify-center sm:justify-end">
                    {totalPages > 1 && (
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious
                              onClick={() =>
                                setCurrentPage(Math.max(1, currentPage - 1))
                              }
                              className={
                                currentPage === 1
                                  ? "pointer-events-none opacity-50"
                                  : "cursor-pointer"
                              }
                            />
                          </PaginationItem>

                          {/* Páginas */}
                          {Array.from(
                            { length: Math.min(5, totalPages) },
                            (_, i) => {
                              let pageNumber;
                              if (totalPages <= 5) {
                                pageNumber = i + 1;
                              } else if (currentPage <= 3) {
                                pageNumber = i + 1;
                              } else if (currentPage >= totalPages - 2) {
                                pageNumber = totalPages - 4 + i;
                              } else {
                                pageNumber = currentPage - 2 + i;
                              }

                              return (
                                <PaginationItem key={pageNumber}>
                                  <PaginationLink
                                    onClick={() => setCurrentPage(pageNumber)}
                                    isActive={currentPage === pageNumber}
                                    className="cursor-pointer"
                                  >
                                    {pageNumber}
                                  </PaginationLink>
                                </PaginationItem>
                              );
                            }
                          )}

                          {totalPages > 5 && currentPage < totalPages - 2 && (
                            <>
                              <PaginationItem>
                                <PaginationEllipsis />
                              </PaginationItem>
                              <PaginationItem>
                                <PaginationLink
                                  onClick={() => setCurrentPage(totalPages)}
                                  className="cursor-pointer"
                                >
                                  {totalPages}
                                </PaginationLink>
                              </PaginationItem>
                            </>
                          )}

                          <PaginationItem>
                            <PaginationNext
                              onClick={() =>
                                setCurrentPage(
                                  Math.min(totalPages, currentPage + 1)
                                )
                              }
                              className={
                                currentPage === totalPages
                                  ? "pointer-events-none opacity-50"
                                  : "cursor-pointer"
                              }
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="registration" className="mt-6">
              <div className="space-y-4">
                <div className="text-center py-8">
                  <h2 className="text-lg font-semibold mb-4">
                    Em manutenção...
                  </h2>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
