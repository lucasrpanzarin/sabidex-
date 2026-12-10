import type { Capitulo } from "./tipos";

// Matemática do 4º ano, Unidade 11 (páginas 180 a 221 do livro; as páginas de abertura não vieram nas fotos).
// O livro é a base: os exemplos e as contas seguem o mesmo nível e o mesmo método, mas os números mudam a cada
// partida (src/lib/contas.ts). Respostas de tempo vêm em duas caixas (ex.: horas e minutos; campo `partes`).
// Matemática não usa temas, pares nem linha do tempo: as fases usam `matematica` (veja tipos.ts).
export const matematica11: Capitulo = {
  "id": "matematica-11",
  "numero": 11,
  "titulo": "Medidas de tempo e de temperatura",
  "subtitulo": "Horas, minutos e segundos, dias e semanas, grau Celsius e amplitude térmica",
  "materia": "Matemática",
  "temas": [],
  "pares": [],
  "linha": [],
  "quiz": [
    {
      "frase": "Na foto do livro, o termômetro de rua marcava 62 °C.",
      "verdadeira": false,
      "explicacao": "Ele marcava 26 °C: vinte e seis graus Celsius."
    },
    {
      "frase": "1 dia tem 12 horas.",
      "verdadeira": false,
      "explicacao": "1 dia tem 24 horas."
    },
    {
      "frase": "1 ano tem 365 ou 366 dias.",
      "verdadeira": true,
      "explicacao": "E 1 mês tem de 28 a 31 dias."
    },
    {
      "frase": "No relógio de ponteiros, quando o ponteiro maior dá uma volta inteira, passa 1 minuto.",
      "verdadeira": false,
      "explicacao": "Uma volta inteira do ponteiro maior é 1 hora: o ponteiro menor anda de um número para o seguinte."
    },
    {
      "frase": "Das 12h às 15h50 passaram 3 horas e 50 minutos.",
      "verdadeira": true,
      "explicacao": "De 12h a 15h são 3 horas, e de 15h a 15h50 são mais 50 minutos."
    },
    {
      "frase": "Das 08:55 às 09:05 passaram 50 minutos.",
      "verdadeira": false,
      "explicacao": "Das 8h55 às 9h são 5 minutos, e das 9h às 9h05, mais 5: 10 minutos."
    },
    {
      "frase": "4 semanas e 3 dias são 31 dias.",
      "verdadeira": true,
      "explicacao": "4 × 7 + 3 = 28 + 3 = 31 dias."
    },
    {
      "frase": "Para transformar dias em semanas, multiplicamos por 7.",
      "verdadeira": false,
      "explicacao": "De dias para semanas, dividimos por 7. De semanas para dias é que multiplicamos."
    },
    {
      "frase": "Em 23 ÷ 7 = 3 e resto 2, o 3 são as semanas e o 2 são os dias.",
      "verdadeira": true,
      "explicacao": "23 dias são 3 semanas e 2 dias: o quociente são as semanas e o resto são os dias."
    },
    {
      "frase": "365 dias são 52 semanas exatas, sem sobrar nenhum dia.",
      "verdadeira": false,
      "explicacao": "365 ÷ 7 = 52 e resto 1: são 52 semanas e 1 dia."
    },
    {
      "frase": "Para transformar dias em horas, dividimos por 24.",
      "verdadeira": false,
      "explicacao": "De dias para horas, multiplicamos por 24 (6 dias = 144 horas). De horas para dias, dividimos."
    },
    {
      "frase": "2 horas e 43 minutos são 163 minutos.",
      "verdadeira": true,
      "explicacao": "2 × 60 + 43 = 120 + 43 = 163 minutos."
    },
    {
      "frase": "90 minutos de natação são 1 hora e 50 minutos.",
      "verdadeira": false,
      "explicacao": "90 ÷ 60 = 1 e resto 30: são 1 hora e 30 minutos."
    },
    {
      "frase": "7 minutos e 15 segundos são 435 segundos.",
      "verdadeira": true,
      "explicacao": "7 × 60 + 15 = 420 + 15 = 435 segundos."
    },
    {
      "frase": "A temperatura de fusão do gelo é 100 °C.",
      "verdadeira": false,
      "explicacao": "O gelo começa a derreter a 0 °C. É a água que começa a ferver a 100 °C (temperatura de ebulição)."
    },
    {
      "frase": "Uma pessoa com 38 °C está com febre, porque passou de 37,8 °C.",
      "verdadeira": true,
      "explicacao": "Acima de 37,8 °C, a pessoa está com febre."
    },
    {
      "frase": "A temperatura do corpo humano considerada ideal fica entre 36 °C e 36,7 °C.",
      "verdadeira": true,
      "explicacao": "É a faixa ideal que o livro mostra."
    },
    {
      "frase": "Quanto menor a temperatura, mais quente está o clima.",
      "verdadeira": false,
      "explicacao": "É o contrário: quanto maior a temperatura, mais quente; quanto menor, mais frio."
    },
    {
      "frase": "Máxima de 31 °C e mínima de 25 °C dão amplitude térmica de 6 °C.",
      "verdadeira": true,
      "explicacao": "Amplitude térmica é a diferença entre a máxima e a mínima: 31 − 25 = 6 °C."
    },
    {
      "frase": "1 século tem 10 anos.",
      "verdadeira": false,
      "explicacao": "1 século tem 100 anos. Quem tem 10 anos é a década."
    }
  ],
  "prova": [
    {
      "pergunta": "Qual é o instrumento usado para medir a temperatura?",
      "opcoes": [
        "Fita métrica",
        "Balança",
        "Cronômetro",
        "Termômetro"
      ],
      "certa": 3,
      "explicacao": "A temperatura é medida com o termômetro, que pode ser de álcool, digital ou infravermelho."
    },
    {
      "pergunta": "Qual é o símbolo do grau Celsius, a unidade de temperatura que usamos no Brasil?",
      "opcoes": [
        "C°",
        "°G",
        "°C",
        "GC"
      ],
      "certa": 2,
      "explicacao": "O grau Celsius é representado pelo símbolo °C."
    },
    {
      "pergunta": "Quantos anos tem 1 século?",
      "opcoes": [
        "10 anos",
        "100 anos",
        "1 000 anos",
        "15 anos"
      ],
      "certa": 1,
      "explicacao": "1 século tem 100 anos. A década tem 10 e o milênio tem 1 000."
    },
    {
      "pergunta": "Isabela começou a editar um vídeo às 12h e terminou às 15h50. Quanto tempo ela levou?",
      "opcoes": [
        "2 horas e 50 minutos",
        "3 horas e 10 minutos",
        "15 horas e 50 minutos",
        "3 horas e 50 minutos"
      ],
      "certa": 3,
      "explicacao": "De 12h a 15h são 3 horas. De 15h a 15h50 são mais 50 minutos: 3 horas e 50 minutos."
    },
    {
      "pergunta": "Lia ficou em Paris por 4 semanas e 3 dias. Quantos dias são?",
      "opcoes": [
        "31 dias",
        "28 dias",
        "43 dias",
        "35 dias"
      ],
      "certa": 0,
      "explicacao": "Cada semana tem 7 dias: 4 × 7 + 3 = 28 + 3 = 31 dias."
    },
    {
      "pergunta": "23 dias ÷ 7 = 3 e resto 2. Em semanas e dias, o que é o resto 2?",
      "opcoes": [
        "As semanas",
        "As horas",
        "Os dias",
        "Os meses"
      ],
      "certa": 2,
      "explicacao": "O quociente são as semanas e o resto são os dias: 23 dias são 3 semanas e 2 dias."
    },
    {
      "pergunta": "Acima de qual temperatura do corpo a pessoa está com febre?",
      "opcoes": [
        "36,0 °C",
        "37,8 °C",
        "36,5 °C",
        "36,7 °C"
      ],
      "certa": 1,
      "explicacao": "A temperatura ideal vai de 36 °C a 36,7 °C. Acima de 37,8 °C, é febre."
    },
    {
      "pergunta": "Isabela trabalha das 9h30 às 16h30, com 1 hora de almoço, de segunda a sexta. Quantas horas ela trabalha por semana?",
      "opcoes": [
        "30 horas",
        "6 horas",
        "7 horas",
        "35 horas"
      ],
      "certa": 0,
      "explicacao": "Das 9h30 às 16h30 são 7 horas; tirando 1 hora de almoço, 6 horas por dia. 6 × 5 dias = 30 horas."
    },
    {
      "pergunta": "No Rio de Janeiro, a máxima foi 31 °C e a mínima foi 25 °C. Qual foi a amplitude térmica?",
      "opcoes": [
        "56 °C",
        "6 °C",
        "25 °C",
        "31 °C"
      ],
      "certa": 1,
      "explicacao": "Amplitude térmica é a máxima menos a mínima: 31 − 25 = 6 °C."
    },
    {
      "pergunta": "Um evento durou 190 minutos. Qual destes registros está errado?",
      "opcoes": [
        "10 200 segundos",
        "Mais de 3 horas",
        "3 horas e 10 minutos",
        "11 400 segundos"
      ],
      "certa": 0,
      "explicacao": "190 minutos = 3 horas e 10 minutos, mais de 3 horas. Em segundos: 190 × 60 = 11 400, e não 10 200."
    }
  ],
  "lacunas": [
    {
      "frase": "1 hora tem 60 ___.",
      "resposta": "minutos",
      "distratores": [
        "segundos",
        "dias",
        "semanas"
      ]
    },
    {
      "frase": "1 dia tem 24 ___.",
      "resposta": "horas",
      "distratores": [
        "minutos",
        "semanas",
        "segundos"
      ]
    },
    {
      "frase": "1 mês tem de 28 a 31 ___.",
      "resposta": "dias",
      "distratores": [
        "horas",
        "semanas",
        "anos"
      ]
    },
    {
      "frase": "O instrumento que mede a temperatura é o ___.",
      "resposta": "termômetro",
      "distratores": [
        "cronômetro",
        "relógio",
        "calendário"
      ]
    },
    {
      "frase": "A temperatura é uma ___, assim como o tempo, a massa e o comprimento.",
      "resposta": "grandeza",
      "distratores": [
        "unidade",
        "instrumento",
        "escala"
      ]
    },
    {
      "frase": "A temperatura de ___ do gelo é 0 °C: o gelo começa a derreter.",
      "resposta": "fusão",
      "distratores": [
        "ebulição",
        "febre",
        "amplitude"
      ]
    },
    {
      "frase": "A temperatura de ___ da água é 100 °C: a água começa a ferver.",
      "resposta": "ebulição",
      "distratores": [
        "fusão",
        "variação",
        "estufa"
      ]
    },
    {
      "frase": "A diferença entre a temperatura máxima e a mínima é a amplitude ___.",
      "resposta": "térmica",
      "distratores": [
        "clínica",
        "científica",
        "digital"
      ]
    },
    {
      "frase": "Os títulos em destaque das notícias são chamados de ___.",
      "resposta": "manchetes",
      "distratores": [
        "legendas",
        "colunas",
        "entrevistas"
      ]
    },
    {
      "frase": "O jornalista que apresenta um telejornal é o ___.",
      "resposta": "âncora",
      "distratores": [
        "repórter",
        "colunista",
        "astrônomo"
      ]
    },
    {
      "frase": "Uma ___ tem 15 dias.",
      "resposta": "quinzena",
      "distratores": [
        "semana",
        "década",
        "hora"
      ]
    },
    {
      "frase": "Um ___ tem 2 meses.",
      "resposta": "bimestre",
      "distratores": [
        "semestre",
        "século",
        "milênio"
      ]
    },
    {
      "frase": "Um ___ tem 6 meses.",
      "resposta": "semestre",
      "distratores": [
        "bimestre",
        "milênio",
        "século"
      ]
    },
    {
      "frase": "Um ___ tem 1 000 anos.",
      "resposta": "milênio",
      "distratores": [
        "século",
        "semestre",
        "bimestre"
      ]
    },
    {
      "frase": "Para transformar semanas em dias, multiplicamos por ___.",
      "resposta": "7",
      "distratores": [
        "24",
        "60",
        "15"
      ]
    },
    {
      "frase": "Para transformar horas em minutos, multiplicamos por ___.",
      "resposta": "60",
      "distratores": [
        "7",
        "24",
        "100"
      ]
    },
    {
      "frase": "A febre amarela é uma doença infecciosa causada por ___.",
      "resposta": "vírus",
      "distratores": [
        "frio",
        "inseticida",
        "calor"
      ]
    },
    {
      "frase": "O aquecimento global é provocado pelo efeito ___.",
      "resposta": "estufa",
      "distratores": [
        "deserto",
        "termômetro",
        "inverno"
      ]
    },
    {
      "frase": "Silvana escreveu um artigo para uma revista ___ sobre as abelhas e os inseticidas.",
      "resposta": "científica",
      "distratores": [
        "esportiva",
        "de moda",
        "de receitas"
      ]
    },
    {
      "frase": "A data 15/03/2026 também pode ser escrita como 15 de ___ de 2026.",
      "resposta": "março",
      "distratores": [
        "maio",
        "fevereiro",
        "dezembro"
      ]
    },
    {
      "frase": "O horário 11h10 também se escreve 11 horas e 10 ___.",
      "resposta": "minutos",
      "distratores": [
        "segundos",
        "dias",
        "meses"
      ]
    },
    {
      "frase": "A temperatura média do ar no Brasil costuma variar entre 18 °C no ___ e 32 °C no verão.",
      "resposta": "inverno",
      "distratores": [
        "verão",
        "outono",
        "dia"
      ]
    },
    {
      "frase": "No mapa do Caio, as máximas eram: Belém 32 °C, Recife 30 °C, Curitiba 21 °C e Porto Velho 25 °C. A mais alta era em ___.",
      "resposta": "Belém",
      "distratores": [
        "Curitiba",
        "Recife",
        "Porto Velho"
      ]
    },
    {
      "frase": "No mapa do Caio, as máximas eram: Belém 32 °C, Recife 30 °C, Curitiba 21 °C e Campo Grande 26 °C. A mais baixa era em ___.",
      "resposta": "Curitiba",
      "distratores": [
        "Belém",
        "Campo Grande",
        "Recife"
      ]
    },
    {
      "frase": "Na previsão do Caio, Campo Grande teria 26 °C e Porto Velho, 25 °C. A mais quente das duas seria ___.",
      "resposta": "Campo Grande",
      "distratores": [
        "Porto Velho",
        "Curitiba",
        "Recife"
      ]
    },
    {
      "frase": "Em Recife, a máxima de 30 °C se escreve ___ graus Celsius.",
      "resposta": "trinta",
      "distratores": [
        "treze",
        "três",
        "trezentos"
      ]
    },
    {
      "frase": "Em Porto Velho, a máxima de 25 °C se escreve vinte e ___ graus Celsius.",
      "resposta": "cinco",
      "distratores": [
        "seis",
        "um",
        "quinze"
      ]
    },
    {
      "frase": "Na tabela, as máximas eram: Brasiléia 30 °C, Chapadinha 34 °C e Blumenau 24 °C. A maior máxima era em ___.",
      "resposta": "Chapadinha",
      "distratores": [
        "Brasiléia",
        "Blumenau",
        "Belém"
      ]
    },
    {
      "frase": "Na tabela, as mínimas eram: Brasiléia 23 °C, Chapadinha 24 °C e Blumenau 19 °C. A menor mínima era em ___.",
      "resposta": "Blumenau",
      "distratores": [
        "Chapadinha",
        "Brasiléia",
        "Recife"
      ]
    },
    {
      "frase": "No gráfico de Júlia, as máximas eram: terça 23 °C, quarta 21 °C, quinta 22 °C e sexta 19 °C. A mais baixa delas foi na ___-feira.",
      "resposta": "sexta",
      "distratores": [
        "terça",
        "quarta",
        "quinta"
      ]
    },
    {
      "frase": "O livro \"O frio pode ser quente?\" foi escrito por Jandira ___.",
      "resposta": "Masur",
      "distratores": [
        "Celsius",
        "Tatit",
        "Silva"
      ]
    },
    {
      "frase": "Para fazer o gráfico na planilha, vamos ao menu ___ e escolhemos Gráfico de colunas ou de barras.",
      "resposta": "Inserir",
      "distratores": [
        "Salvar",
        "Apagar",
        "Imprimir"
      ]
    },
    {
      "frase": "Com a calculadora: 1 década tem ___ dias (10 × 365).",
      "resposta": "3 650",
      "distratores": [
        "365",
        "36 500",
        "1 000"
      ]
    },
    {
      "frase": "Com a calculadora: 1 milênio tem ___ meses (1 000 × 12).",
      "resposta": "12 000",
      "distratores": [
        "1 200",
        "1 000",
        "120 000"
      ]
    },
    {
      "frase": "Com a calculadora: 1 ano de 365 dias tem ___ minutos (365 × 1 440).",
      "resposta": "525 600",
      "distratores": [
        "8 760",
        "52 560",
        "1 440"
      ]
    },
    {
      "frase": "Com a calculadora: 1 século (100 anos de 365 dias) tem ___ horas (36 500 × 24).",
      "resposta": "876 000",
      "distratores": [
        "87 600",
        "8 760",
        "36 500"
      ]
    },
    {
      "frase": "A foto do livro mostra um incêndio em área de floresta na cidade de ___, em Goiás.",
      "resposta": "Goiânia",
      "distratores": [
        "Anápolis",
        "Caucaia",
        "Curitiba"
      ]
    },
    {
      "frase": "Pela pesquisa da NOAA e da Nasa, em 2024 a temperatura média do planeta foi 13,9 + 1,29 = ___ °C.",
      "resposta": "15,19",
      "distratores": [
        "14,19",
        "15,29",
        "13,91"
      ]
    },
    {
      "frase": "Lia foi a Paris para cobrir os Jogos Olímpicos e Paralímpicos de ___.",
      "resposta": "2024",
      "distratores": [
        "2026",
        "2022",
        "2025"
      ]
    },
    {
      "frase": "Em Campo Grande, a máxima de 26 °C se escreve vinte e ___ graus Celsius.",
      "resposta": "seis",
      "distratores": [
        "cinco",
        "um",
        "dois"
      ]
    },
    {
      "frase": "Em Curitiba, a máxima de 21 °C se escreve vinte e ___ graus Celsius.",
      "resposta": "um",
      "distratores": [
        "dois",
        "seis",
        "cinco"
      ]
    },
    {
      "frase": "Isabela fica 7 horas no trabalho, mas tira 1 hora de almoço: trabalha ___ horas por dia.",
      "resposta": "6",
      "distratores": [
        "7",
        "8",
        "5"
      ]
    },
    {
      "frase": "Na situação da Isabela apareceram as unidades horas, minutos, dias e ___.",
      "resposta": "semanas",
      "distratores": [
        "séculos",
        "segundos",
        "anos"
      ]
    },
    {
      "frase": "Num gráfico de colunas de temperaturas, a coluna mais ___ mostra a temperatura mais alta.",
      "resposta": "alta",
      "distratores": [
        "baixa",
        "fina",
        "clara"
      ]
    },
    {
      "frase": "Na planilha, escolhemos Coluna 2D e, dentro dela, Coluna ___.",
      "resposta": "agrupada",
      "distratores": [
        "separada",
        "colorida",
        "dupla"
      ]
    },
    {
      "frase": "Para completar o gráfico, inserimos um título, os títulos dos eixos e a ___ das informações.",
      "resposta": "fonte",
      "distratores": [
        "cor",
        "data",
        "letra"
      ]
    },
    {
      "frase": "Na planilha de exemplo, as mínimas eram: Dia 1 22, Dia 2 19, Dia 3 20, Dia 4 15 e Dia 5 16. A mais baixa foi no Dia ___.",
      "resposta": "4",
      "distratores": [
        "1",
        "3",
        "5"
      ]
    }
  ],
  "quemSou": [
    {
      "resposta": "Termômetro",
      "pistas": [
        "Posso ser de álcool colorido, digital ou infravermelho.",
        "Os clínicos podem ser analógicos ou digitais.",
        "Sou o instrumento que mede a temperatura."
      ],
      "distratores": [
        "Cronômetro",
        "Relógio",
        "Calendário"
      ]
    },
    {
      "resposta": "Anders Celsius",
      "pistas": [
        "Fui um astrônomo sueco, e minha escala virou padrão em grande parte do mundo.",
        "Em 1742, criei uma escala com o 0 no gelo derretendo e o 100 na água fervendo.",
        "A unidade grau Celsius tem o meu nome."
      ],
      "distratores": [
        "Paulo Tatit",
        "Caio",
        "Silvana"
      ]
    },
    {
      "resposta": "Amplitude térmica",
      "pistas": [
        "Também me chamam de variação de temperatura.",
        "Para me achar, faço uma subtração.",
        "Sou a diferença entre a temperatura máxima e a mínima."
      ],
      "distratores": [
        "Temperatura de fusão",
        "Temperatura de ebulição",
        "Temperatura ideal"
      ]
    },
    {
      "resposta": "Âncora",
      "pistas": [
        "Elisa é uma de mim.",
        "Sou jornalista e apareço na televisão.",
        "Sou responsável por apresentar um telejornal."
      ],
      "distratores": [
        "Gerente de redes sociais",
        "Repórter",
        "Colunista"
      ]
    },
    {
      "resposta": "Gerente de redes sociais",
      "pistas": [
        "Isabela trabalha assim no Jornal Atual.",
        "Crio, administro e divulgo o conteúdo de uma empresa na internet.",
        "Sou o contato entre a empresa e os seguidores dela nas redes sociais."
      ],
      "distratores": [
        "Âncora",
        "Repórter",
        "Colunista"
      ]
    },
    {
      "resposta": "Manchete",
      "pistas": [
        "Apareço no alto das notícias.",
        "Quero chamar a atenção do público leitor.",
        "Sou o título em destaque de uma notícia."
      ],
      "distratores": [
        "Legenda",
        "Entrevista",
        "Previsão do tempo"
      ]
    },
    {
      "resposta": "Paulo Tatit",
      "pistas": [
        "Em 2025, estive no 26º Grammy Latino, em Las Vegas.",
        "Sou músico autodidata, compositor e também arquiteto.",
        "Ajudei a fundar o Palavra Cantada e compus \"Vai e vem das estações\"."
      ],
      "distratores": [
        "Anders Celsius",
        "Caio",
        "Carlos"
      ]
    },
    {
      "resposta": "O tempo",
      "pistas": [
        "Posso ser medido em segundos, horas, dias e séculos.",
        "Sou a resposta da charada da família.",
        "Quando me perdem, jamais conseguem me recuperar."
      ],
      "distratores": [
        "A temperatura",
        "O termômetro",
        "O calendário"
      ]
    },
    {
      "resposta": "Segundo",
      "pistas": [
        "Beatriz me usou para registrar as entrevistas.",
        "Sou a menor unidade do quadro de medidas de tempo.",
        "60 de mim formam 1 minuto."
      ],
      "distratores": [
        "Minuto",
        "Dia",
        "Quinzena"
      ]
    },
    {
      "resposta": "Febre amarela",
      "pistas": [
        "Causo mal-estar, dor de cabeça, vômito, diarreia e febre acima de 38 °C.",
        "Elisa avisou no telejornal que meus casos estão crescendo e que há vacina.",
        "Meu nome tem uma cor."
      ],
      "distratores": [
        "Gripe",
        "Dengue",
        "Catapora"
      ]
    },
    {
      "resposta": "Toronto",
      "pistas": [
        "Fico no Canadá.",
        "Vitória anunciou ali máxima de 5 °C e mínima de 2 °C.",
        "Comparada ao Rio de Janeiro, sou a cidade onde está mais frio."
      ],
      "distratores": [
        "Rio de Janeiro",
        "Belém",
        "Recife"
      ]
    }
  ],
  "classificar": [
    {
      "pergunta": "Causa ou consequência do aquecimento global?",
      "grupos": [
        {
          "nome": "Causa",
          "itens": [
            "Desmatamento de florestas",
            "Emissão de poluentes",
            "Queimadas",
            "Efeito estufa"
          ]
        },
        {
          "nome": "Consequência",
          "itens": [
            "Secas",
            "Falta de água potável",
            "Crescimento de desertos",
            "Morte de animais e plantas"
          ]
        }
      ]
    },
    {
      "pergunta": "Para converter: multiplicar ou dividir?",
      "grupos": [
        {
          "nome": "Multiplicar",
          "itens": [
            "Semanas em dias",
            "Dias em horas",
            "Horas em minutos"
          ]
        },
        {
          "nome": "Dividir",
          "itens": [
            "Dias em semanas",
            "Horas em dias",
            "Segundos em minutos"
          ]
        }
      ]
    },
    {
      "pergunta": "A pessoa está com febre?",
      "grupos": [
        {
          "nome": "Com febre",
          "itens": [
            "38 °C",
            "38,5 °C",
            "39 °C"
          ]
        },
        {
          "nome": "Sem febre",
          "itens": [
            "36 °C",
            "36,6 °C",
            "36,7 °C"
          ]
        }
      ]
    },
    {
      "pergunta": "Que imagem combina com a manchete?",
      "grupos": [
        {
          "nome": "Dia agradável: roupa leve no parque",
          "itens": [
            "Mínima de 23 °C e máxima de 26 °C",
            "Máxima de 24 °C"
          ]
        },
        {
          "nome": "Frio: gorro e casaco",
          "itens": [
            "10 °C no Sul do país",
            "Mínima de 2 °C em Toronto"
          ]
        },
        {
          "nome": "Muito calor: ventilador",
          "itens": [
            "35 °C no litoral",
            "Máxima de 34 °C em Chapadinha"
          ]
        }
      ]
    },
    {
      "pergunta": "Mais quente ou mais fria? (máximas da previsão do Caio)",
      "grupos": [
        {
          "nome": "Mais quente",
          "itens": [
            "Belém: 32 °C",
            "Recife: 30 °C"
          ]
        },
        {
          "nome": "Mais fria",
          "itens": [
            "Curitiba: 21 °C",
            "Belo Horizonte: 24 °C"
          ]
        }
      ]
    },
    {
      "pergunta": "É uma unidade de medida de tempo?",
      "grupos": [
        {
          "nome": "Sim",
          "itens": [
            "Quinzena",
            "Bimestre",
            "Século",
            "Segundo"
          ]
        },
        {
          "nome": "Não",
          "itens": [
            "Grau Celsius",
            "Termômetro",
            "Manchete"
          ]
        }
      ]
    },
    {
      "pergunta": "É uma data ou um horário?",
      "grupos": [
        {
          "nome": "Data",
          "itens": [
            "15/03/2026",
            "15.03.2026",
            "15 de março de 2026"
          ]
        },
        {
          "nome": "Horário",
          "itens": [
            "11h10",
            "11h10min",
            "11 horas e 10 minutos"
          ]
        }
      ]
    }
  ],
  "causas": [
    {
      "causa": "Os gases poluentes retêm o calor do sol, como o vidro de uma estufa",
      "consequencia": "A temperatura do planeta aumenta: é o aquecimento global"
    },
    {
      "causa": "O aumento do calor no planeta",
      "consequencia": "Crescem os desertos, faltam água e alimentos, e animais e plantas morrem"
    },
    {
      "causa": "Diminuir os poluentes, as queimadas e o desmatamento",
      "consequencia": "Ajuda a combater o aquecimento do planeta"
    },
    {
      "causa": "Inseticidas aplicados sem cuidado contaminam as abelhas",
      "consequencia": "Uma colmeia inteira pode ser exterminada em 24 horas"
    },
    {
      "causa": "A temperatura do corpo passa de 37,8 °C",
      "consequencia": "A pessoa está com febre"
    },
    {
      "causa": "O gelo chega a 0 °C",
      "consequencia": "O gelo começa a derreter (temperatura de fusão)"
    },
    {
      "causa": "A água chega a 100 °C",
      "consequencia": "A água começa a ferver (temperatura de ebulição)"
    },
    {
      "causa": "A escala foi criada por Anders Celsius",
      "consequencia": "Suas 100 partes se chamam graus Celsius, em homenagem a ele"
    },
    {
      "causa": "Medimos a temperatura do ar",
      "consequencia": "Conhecemos o clima e fazemos previsões de frio, calor ou chuva"
    },
    {
      "causa": "O Brasil e o Japão recebem a luz do sol em momentos diferentes",
      "consequencia": "Quando amanhece no Brasil, anoitece no Japão: os horários são diferentes"
    }
  ],
  "matematica": {
    "nomeDesafio": [
      "Horários e períodos",
      "Relógio, calendário e temperaturas"
    ],
    "exemplos": [
      {
        "titulo": "Lendo o relógio",
        "ideia": "No relógio de ponteiros, o ponteiro **menor** mostra as **horas** e o **maior** mostra os **minutos**: cada número vale **5 minutos**.",
        "situacao": "O ponteiro menor passou do 3, e o maior está no 10. Que horário o relógio marca?",
        "passos": [
          "O ponteiro menor passou do **3**: são 3 horas.",
          "O ponteiro maior está no **10**: 10 × 5 = **50 minutos**.",
          "O relógio marca **3 horas e 50 minutos**. Quando o ponteiro maior dá uma volta inteira, passa **1 hora**."
        ],
        "treino": "ler-relogio"
      },
      {
        "titulo": "Quanto tempo passou?",
        "ideia": "Para saber quanto tempo passou, contamos no relógio: primeiro as **horas cheias**, depois os **minutos** que sobram.",
        "situacao": "Isabela começou a editar um vídeo às 12h e terminou às 15h50. Quanto tempo ela levou?",
        "passos": [
          "De **12h** a **15h**, o ponteiro maior dá 3 voltas: são **3 horas**.",
          "De **15h** a **15h50**, passam mais **50 minutos**.",
          "Ao todo: **3 horas e 50 minutos**."
        ],
        "treino": "tempo-intervalo"
      },
      {
        "titulo": "Semanas e dias",
        "ideia": "Cada **semana** tem **7 dias**. De semanas para dias, **multiplicamos por 7**; de dias para semanas, **dividimos por 7**.",
        "situacao": "Lia ficou em Paris por 4 semanas e 3 dias para cobrir os Jogos Olímpicos. Quantos dias são?",
        "passos": [
          "4 semanas: 4 × 7 = **28 dias**.",
          "Somamos os 3 dias: 28 + 3 = **31 dias**.",
          "Para voltar, dividimos: 31 ÷ 7 = 4 e resto 3. O **quociente** são as semanas e o **resto** são os dias."
        ],
        "treino": "semanas-dias"
      },
      {
        "titulo": "Dias e horas",
        "ideia": "Cada **dia** tem **24 horas**. De dias para horas, **multiplicamos por 24**; de horas para dias, **dividimos por 24**.",
        "situacao": "Uma colmeia pode ser exterminada em 24 horas. E 6 dias, quantas horas são?",
        "passos": [
          "24 horas é o mesmo que **1 dia**.",
          "6 dias: 6 × 24 = **144 horas**.",
          "Para voltar: 144 ÷ 24 = **6 dias**."
        ],
        "treino": "dias-horas"
      },
      {
        "titulo": "Horas e minutos",
        "ideia": "Cada **hora** tem **60 minutos**. De horas para minutos, **multiplicamos por 60**; de minutos para horas, **dividimos por 60**.",
        "situacao": "Uma pessoa idosa ficou na fila do banco por 2 horas e 43 minutos. Quantos minutos são?",
        "passos": [
          "2 horas: 2 × 60 = **120 minutos**.",
          "Somamos os 43 minutos: 120 + 43 = **163 minutos**.",
          "Para voltar: 163 ÷ 60 = 2 e resto 43. O **quociente** são as horas e o **resto** são os minutos."
        ],
        "treino": "horas-minutos"
      },
      {
        "titulo": "Minutos e segundos",
        "ideia": "Cada **minuto** tem **60 segundos**. De minutos para segundos, **multiplicamos por 60**; de segundos para minutos, **dividimos por 60**.",
        "situacao": "Uma entrevista de Beatriz durou 7 minutos e 15 segundos. Quantos segundos são?",
        "passos": [
          "7 minutos: 7 × 60 = **420 segundos**.",
          "Somamos os 15 segundos: 420 + 15 = **435 segundos**.",
          "Para voltar: 435 ÷ 60 = 7 e resto 15, ou seja, **7 minutos e 15 segundos**."
        ],
        "treino": "minutos-segundos"
      },
      {
        "titulo": "Amplitude térmica",
        "ideia": "A **amplitude térmica** é a diferença entre a temperatura **máxima** e a **mínima**, em **graus Celsius** (°C).",
        "situacao": "No Rio de Janeiro, a máxima foi 31 °C e a mínima foi 25 °C. Qual foi a amplitude térmica?",
        "passos": [
          "A maior temperatura é **31 °C** e a menor é **25 °C**.",
          "Fazemos a diferença: 31 − 25 = **6**.",
          "A amplitude térmica foi de **6 °C**."
        ],
        "treino": "amplitude-termica"
      }
    ],
    "treino": [
      "tempo-equivalencia",
      "ler-relogio",
      "tempo-intervalo",
      "tempo-intervalo",
      "semanas-dias",
      "dias-semanas",
      "dias-horas",
      "horas-minutos",
      "minutos-horas",
      "amplitude-termica"
    ],
    "desafio": [
      "ler-relogio",
      "tempo-horario",
      "tempo-a-cada",
      "fuso-horario",
      "tempo-ritmo",
      "minutos-segundos",
      "segundos-minutos",
      "periodos-tempo",
      "amplitude-estacoes",
      "temperatura-diferenca"
    ],
    "prova": [
      "ler-relogio",
      "tempo-intervalo",
      "tempo-horario",
      "semanas-dias",
      "dias-semanas",
      "dias-horas",
      "horas-minutos",
      "minutos-horas",
      "segundos-minutos",
      "amplitude-termica"
    ]
  }
};
