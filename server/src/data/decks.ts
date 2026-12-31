import { DeckCategory, DeckSummary, DeckWithCards } from '../types';

/**
 * Baralhos prontos do "Quem Sou Eu? — Versão de cria" — 9 categorias com 24 cartas cada (216 no total).
 *
 * COMO EDITAR OU ADICIONAR PERSONAGENS:
 * - Cada carta tem `{ name: 'Nome exibido', imageUrl: 'https://...' }`.
 * - Se adicionar uma carta sem foto, deixe `imageUrl: ''` (a interface mostra um selo ilustrado automático).
 * - Para criar uma categoria nova, adicione um novo objeto ao array `DECKS` com `id` único.
 * - Salve o arquivo em modo `npm run dev` (ou reinicie o servidor) para aplicar na hora.
 */
export const DECKS: DeckCategory[] = [
  {
    id: 'cultura-br',
    name: 'Cultura BR & Memes',
    emoji: '🇧🇷',
    description: 'Clássicos da TV brasileira, memes lendários, novelas e ícones populares.',
    accent: '#C6F135',
    cards: [
      {
        name: 'Manoel Gomes (Caneta Azul)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Manoel_Gomes_2026.png/330px-Manoel_Gomes_2026.png',
        bio: 'Cantor e compositor maranhense (real, vivo) que viralizou no Brasil inteiro com o hit "Caneta Azul" e seus memes cantando.',
      },
      {
        name: 'Vira-Lata Caramelo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Cachorro_na_praia_%282445159815%29.jpg/330px-Cachorro_na_praia_%282445159815%29.jpg',
        bio: 'Símbolo informal do Brasil — o cachorro vira-lata de pelagem caramelo presente nas ruas, memes e cultura popular brasileira.',
      },
      {
        name: 'Inês Brasil',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/In%C3%AAs_Brasil_-_Lady_Night_2024.png/330px-In%C3%AAs_Brasil_-_Lady_Night_2024.png',
        bio: 'Personalidade da internet e cantora brasileira (real, viva), famosa pelos vídeos de inscrição do BBB e bordões icônicos na web.',
      },
      {
        name: 'Nazaré Tedesco',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sorrah_2019.jpg/330px-Sorrah_2019.jpg',
        bio: 'Vilã fictícia da novela "Senhora do Destino" (interpretada por Renata Sorrah), eterna no meme mundial da mulher confusa com equações.',
      },
      {
        name: 'Seu Madruga',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/2/27/Seu_Madruga.png/330px-Seu_Madruga.png',
        bio: 'Personagem fictício mexicano da série "Chaves" (Ramón Valdés), famoso por dever 14 meses de aluguel e pelas frases icônicas.',
      },
      {
        name: 'Faustão',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Faustosilva.jpg/330px-Faustosilva.jpg',
        bio: 'Apresentador brasileiro de TV (real, vivo), comandou o Domingão do Faustão por décadas com bordões como "Ô loco, meu!" e "Errou!".',
      },
      {
        name: 'Ana Maria Braga',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Ana_Maria_Braga_in_2019_01.jpg/330px-Ana_Maria_Braga_in_2019_01.jpg',
        bio: 'Apresentadora brasileira de TV (real, viva), comanda o programa matinal "Mais Você" na Globo ao lado do papagaio Louro.',
      },
      {
        name: 'Louro José',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/2/25/Louro_Jos%C3%A9_e_Tom_Veiga.png/330px-Louro_Jos%C3%A9_e_Tom_Veiga.png',
        bio: 'Boneco papagaio fictício da TV brasileira (criado por Tom Veiga), parceiro bem-humorado de Ana Maria Braga no "Mais Você".',
      },
      {
        name: 'Zé Gotinha',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Z%C3%A9_Gotinha%2C_2023_%28cropped%29.jpg/330px-Z%C3%A9_Gotinha%2C_2023_%28cropped%29.jpg',
        bio: 'Mascote fictício oficial das campanhas de vacinação no Brasil, criado por Darlan Rosa em 1986 em formato de gotinha branca.',
      },
      {
        name: 'Saci-Pererê',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Saci_Perer%C3%AA.jpg/330px-Saci_Perer%C3%AA.jpg',
        bio: 'Personagem lendário do folclore brasileiro (fictício): menino travesso de uma perna só, gorro vermelho e cachimbo que surge em redemoinhos.',
      },
      {
        name: 'Cabo Daciolo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Deputados_cabo_Daciolo_%28PSOL-RJ%29_e_Marcos_Reategui_%28PSC-AP%29_participam_do_programa_Brasil_em_Debate_%28cropped%29.jpg/330px-Deputados_cabo_Daciolo_%28PSOL-RJ%29_e_Marcos_Reategui_%28PSC-AP%29_participam_do_programa_Brasil_em_Debate_%28cropped%29.jpg',
        bio: 'Político e ex-bombeiro brasileiro (real, vivo), candidato à presidência em 2018 famoso pelos debates virais e o bordão "Glória a Deuxx".',
      },
      {
        name: 'Dona Florinda',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/e/e1/Dona_Florinda.jpg/330px-Dona_Florinda.jpg',
        bio: 'Personagem fictícia de "Chaves" (Florinda Meza), mãe superprotetora do Quico, famosa pelos bobes no cabelo e por bater no Seu Madruga.',
      },
      {
        name: 'Gugu Liberato',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Renato_Cipriano_e_Gugu_Liberato.jpg/330px-Renato_Cipriano_e_Gugu_Liberato.jpg',
        bio: 'Apresentador brasileiro de TV (real, falecido em 2019), marcou os domingos no SBT com o Domingo Legal e a Banheira do Gugu.',
      },
      {
        name: 'Gretchen',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Gretchen_cantora_2.jpg/330px-Gretchen_cantora_2.jpg',
        bio: 'Cantora, dançarina e personalidade brasileira (real, viva), chamada de "Rainha dos Memes" na internet e ícone de "Conga, Conga, Conga".',
      },
      {
        name: 'Tiririca',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Tiririca_na_camara.jpg/330px-Tiririca_na_camara.jpg',
        bio: 'Humorista, cantor e político brasileiro (real, vivo), ficou famoso pelo personagem palhaço, a música "Florentina" e bordões políticos.',
      },
      {
        name: 'Mussum',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/6/65/Mussum.jpeg/330px-Mussum.jpeg',
        bio: 'Humorista e músico brasileiro (real, falecido em 1994), eterno integrante de "Os Trapalhões" famoso pelo jeito de falar com "-is" e o "mé".',
      },
      {
        name: 'Chico Anysio',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Chico_Anysio_e_o_filho_Andr%C3%A9_Lucas_%28cropped%29.jpg/330px-Chico_Anysio_e_o_filho_Andr%C3%A9_Lucas_%28cropped%29.jpg',
        bio: 'Um dos maiores humoristas brasileiros (real, falecido em 2012), criador de mais de 200 personagens como o Professor Raimundo.',
      },
      {
        name: 'Renato Aragão (Didi)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Renato_Arag%C3%A3o_%282017%29_2.jpg/330px-Renato_Arag%C3%A3o_%282017%29_2.jpg',
        bio: 'Humorista e ator cearense (real, vivo), líder do grupo "Os Trapalhões" como o icônico Didi Mocó no cinema e na TV brasileira.',
      },
      {
        name: 'Agostinho Carrara',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Pedro_Cardoso_TV_Brasil.jpg/330px-Pedro_Cardoso_TV_Brasil.jpg',
        bio: 'Personagem fictício da série brasileira "A Grande Família" (Pedro Cardoso), taxista malandro das camisas estampadas e genro de Lineu.',
      },
      {
        name: 'Ratinho',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Entrevista_ao_Programa_do_Ratinho_no_SBT_%28cropped%29.jpg/330px-Entrevista_ao_Programa_do_Ratinho_no_SBT_%28cropped%29.jpg',
        bio: 'Apresentador brasileiro de TV (real, vivo), comanda o "Programa do Ratinho" no SBT com exames de DNA, barracos e o boneco Xaropinho.',
      },
      {
        name: 'Sérgio Mallandro',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/S%C3%A9rgio_Mallandro.jpg/330px-S%C3%A9rgio_Mallandro.jpg',
        bio: 'Humorista e apresentador brasileiro (real, vivo), famoso pelos bordões "Glu-glu", "Ié-ié", "Rá!" e a Porta dos Desesperados.',
      },
      {
        name: 'Datena',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Filia%C3%A7%C3%A3o_do_Datena_19_12_2023_-_Foto_Chico_Ferreira_%2853407967727%29_%28cropped%29.jpg/330px-Filia%C3%A7%C3%A3o_do_Datena_19_12_2023_-_Foto_Chico_Ferreira_%2853407967727%29_%28cropped%29.jpg',
        bio: 'Jornalista e apresentador brasileiro (real, vivo), conhecido por programas policiais na TV ("Brasil Urgente") e pelo bordão "Me ajuda aí!".',
      },
      {
        name: 'Kleber Bambam',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Kleber_Bambam_-_Mesacast_BBB_2025.png/330px-Kleber_Bambam_-_Mesacast_BBB_2025.png',
        bio: 'Ex-BBB e fisiculturista brasileiro (real, vivo), campeão do BBB 1 que virou meme eterno do "Birl!" e "Tá saindo da jaula o monstro!".',
      },
      {
        name: 'Raul Gil',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Raul_Gil_em_2018.png/330px-Raul_Gil_em_2018.png',
        bio: 'Apresentador veterano da TV brasileira (real, vivo), famoso pelos quadros de calouros, "Pra Quem Você Tira o Chapéu?" e o bordão "Pegue o banquinho".',
      },
    ],
  },
  {
    id: 'futebol',
    name: 'Futebol',
    emoji: '⚽',
    description: 'Craques, técnicos, lendas e figuras lendárias da resenha do futebol.',
    accent: '#22C55E',
    cards: [
      {
        name: 'Neymar Jr.',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/330px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg',
        bio: 'Atacante brasileiro (real, vivo), maior artilheiro da Seleção Brasileira, brilhou em Santos, Barcelona e PSG.',
      },
      {
        name: 'Ronaldinho Gaúcho',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/330px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg',
        bio: 'Ex-meia brasileiro (real, vivo), o "Bruxo", campeão mundial em 2002, Bola de Ouro e ídolo do Barcelona pelos dribles mágicos.',
      },
      {
        name: 'Ronaldo Fenômeno',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/330px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg',
        bio: 'Ex-atacante brasileiro (real, vivo), bicampeão mundial (1994 e 2002), artilheiro da Copa de 2002 e três vezes Melhor do Mundo.',
      },
      {
        name: 'Pelé',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Pele_con_brasil_%28cropped%29.jpg/330px-Pele_con_brasil_%28cropped%29.jpg',
        bio: 'Rei do Futebol (real, brasileiro, falecido em 2022), tricampeão mundial pela Seleção Brasileira e ícone eterno do Santos.',
      },
      {
        name: 'Vini Jr.',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg/330px-Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg',
        bio: 'Atacante brasileiro (real, vivo), estrela do Real Madrid e da Seleção Brasileira, eleito melhor jogador do mundo pela FIFA.',
      },
      {
        name: 'Gabigol',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Gabriel_Barbosa_2022.jpg/330px-Gabriel_Barbosa_2022.jpg',
        bio: 'Atacante brasileiro (real, vivo), bicampeão da Libertadores pelo Flamengo e famoso pela comemoração mostrando os braços ("muque").',
      },
      {
        name: 'Deyverson',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Deyverson-2022_%28cropped%29.png/330px-Deyverson-2022_%28cropped%29.png',
        bio: 'Atacante brasileiro (real, vivo), herói do gol do título da Libertadores 2021 pelo Palmeiras e famoso pelo carisma e resenha em campo.',
      },
      {
        name: 'Lionel Messi',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Lionel_Messi_Argentina_v_Egypt_7_July_2026-112%28cropped%29.jpg/330px-Lionel_Messi_Argentina_v_Egypt_7_July_2026-112%28cropped%29.jpg',
        bio: 'Craque argentino (real, vivo), campeão mundial em 2022, 8 vezes Bola de Ouro e maior ídolo da história do Barcelona.',
      },
      {
        name: 'Cristiano Ronaldo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/330px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg',
        bio: 'Craque português (real, vivo), 5 vezes Bola de Ouro, maior artilheiro da Champions League e famoso pelo grito "Siuuu!".',
      },
      {
        name: 'Marta',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/NC_Courage_vs_Orlando_Pride_%28Jun_2024%29_073_%28cropped%29.jpg/330px-NC_Courage_vs_Orlando_Pride_%28Jun_2024%29_073_%28cropped%29.jpg',
        bio: 'Craque brasileira do futebol feminino (real, viva), eleita 6 vezes melhor jogadora do mundo pela FIFA e maior artilheira das Copas.',
      },
      {
        name: 'Adriano Imperador',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Adriano_2009_%28cropped%29.jpg/330px-Adriano_2009_%28cropped%29.jpg',
        bio: 'Ex-atacante brasileiro (real, vivo), ídolo da Inter de Milão, Flamengo e Seleção, famoso pelo chute potente e frases raiz ("Nem cavalo aguenta").',
      },
      {
        name: 'Abel Ferreira',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Audi%C3%AAncia_com_Abel_Ferreira%2C_T%C3%A9cnico_do_Palmeiras_%28cropped%29.jpg/330px-Audi%C3%AAncia_com_Abel_Ferreira%2C_T%C3%A9cnico_do_Palmeiras_%28cropped%29.jpg',
        bio: 'Treinador português de futebol (real, vivo), técnico multicampeão no Palmeiras (bicampeão da Libertadores e Brasileirão).',
      },
      {
        name: 'Vampeta',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/EMERSON_CEAR%C3%81_-_O_PENTACAMPE%C3%83O_VAMPETA_feat.%40felipemosk._%28cropped%29.png/330px-EMERSON_CEAR%C3%81_-_O_PENTACAMPE%C3%83O_VAMPETA_feat.%40felipemosk._%28cropped%29.png',
        bio: 'Ex-volante brasileiro (real, vivo), pentacampeão em 2002 famoso pela cambalhota na rampa do Planalto e pelas histórias na resenha esportiva.',
      },
      {
        name: 'Kaká',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/330px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg',
        bio: 'Ex-meia brasileiro (real, vivo), campeão mundial em 2002, ídolo de São Paulo e Milan e último brasileiro a vencer a Bola de Ouro em 2007.',
      },
      {
        name: 'Galvão Bueno',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Lan%C3%A7amento_Livro_Galv%C3%A3o_Bueno_-_16911800058_%28cropped%29.jpg/330px-Lan%C3%A7amento_Livro_Galv%C3%A3o_Bueno_-_16911800058_%28cropped%29.jpg',
        bio: 'Narrador esportivo brasileiro (real, vivo), voz histórica da Seleção Brasileira e da Fórmula 1 ("É tetra!", "Haja coração!").',
      },
      {
        name: 'Endrick',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Team_Brazil_at_2026_FIFA_World_Cup_by_YantsImages_%28Endrick%29.jpg/330px-Team_Brazil_at_2026_FIFA_World_Cup_by_YantsImages_%28Endrick%29.jpg',
        bio: 'Jovem atacante brasileiro (real, vivo), revelado pelo Palmeiras e contratado pelo Real Madrid, promessa da Seleção Brasileira.',
      },
      {
        name: 'Romário',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Senadores_da_57%C2%AA_Legislatura_%2852689451805%29.jpg/330px-Senadores_da_57%C2%AA_Legislatura_%2852689451805%29.jpg',
        bio: 'Ex-atacante brasileiro e senador (real, vivo), o "Baixinho", craque do tetra em 1994, mais de mil gols na carreira e ídolo no Rio.',
      },
      {
        name: 'Zico',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Zico_2012_3.jpg/330px-Zico_2012_3.jpg',
        bio: 'Ex-meia brasileiro (real, vivo), o "Galinho de Quintino", maior ídolo da história do Flamengo e maestro da Seleção de 1982.',
      },
      {
        name: 'Roberto Carlos',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/330px-LS3_1288_%2853332367864%29_%28cropped%29.jpg',
        bio: 'Ex-lateral-esquerdo brasileiro (real, vivo), pentacampeão em 2002, ídolo do Real Madrid e dono de chutes absurdos de falta.',
      },
      {
        name: 'Rogério Ceni',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Rogerio-Ceni-Sao-Paulo-Juventude-jun-2022_%28cropped%29.jpg/330px-Rogerio-Ceni-Sao-Paulo-Juventude-jun-2022_%28cropped%29.jpg',
        bio: 'Ex-goleiro e treinador brasileiro (real, vivo), maior goleiro-artilheiro da história do futebol e ídolo absoluto do São Paulo.',
      },
      {
        name: 'Richarlison',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Richarlison_%C3%A9_homenageado_na_ALES_%2810.July.2019%29_12_%28cropped2%29.jpg/330px-Richarlison_%C3%A9_homenageado_na_ALES_%2810.July.2019%29_12_%28cropped2%29.jpg',
        bio: 'Atacante brasileiro (real, vivo), o "Pombo", famoso pelo golaço de voleio na Copa de 2022 e pela dança do pombo.',
      },
      {
        name: 'Kylian Mbappé',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Kylian_Mbappe_France_v_Senegal_16_June_2026-354_%28cropped%29.jpg/330px-Kylian_Mbappe_France_v_Senegal_16_June_2026-354_%28cropped%29.jpg',
        bio: 'Atacante francês (real, vivo), campeão mundial em 2018, artilheiro da Copa de 2022 e estrela do Real Madrid pela velocidade.',
      },
      {
        name: 'Diego Maradona',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Argentina_celebrando_copa_%28cropped%29.jpg/330px-Argentina_celebrando_copa_%28cropped%29.jpg',
        bio: 'Lenda argentina do futebol (real, falecido em 2020), campeão mundial em 1986, autor da "Mão de Deus" e ídolo do Napoli.',
      },
      {
        name: 'Raphinha',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Raphinha_Brazil_V_Morocco_13_June_2026-133_%28cropped%29.jpg/330px-Raphinha_Brazil_V_Morocco_13_June_2026-133_%28cropped%29.jpg',
        bio: 'Atacante brasileiro (real, vivo), ponta-direita da Seleção Brasileira e destaque do Barcelona.',
      },
    ],
  },
  {
    id: 'esportistas',
    name: 'Esportistas',
    emoji: '🏅',
    description: 'Lendas olímpicas, tênis, basquete, F1, UFC, boxe, skate, vôlei e surfe.',
    accent: '#FF4D2D',
    cards: [
      // Mulheres (12)
      {
        name: 'Rebeca Andrade',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Rebeca_Andrade_in_2023.jpg/330px-Rebeca_Andrade_in_2023.jpg',
        bio: 'Ginasta brasileira (real, viva, mulher); maior medalhista olímpica da história do Brasil na ginástica artística.',
      },
      {
        name: 'Rayssa Leal',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Rayssa_Leal_cropped_rotated_%282025%29.jpg/330px-Rayssa_Leal_cropped_rotated_%282025%29.jpg',
        bio: 'Skatista brasileira (real, viva, mulher); a "Fadinha" do skate street, multimedalhista olímpica e fenômeno de popularidade.',
      },
      {
        name: 'Daiane dos Santos',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Daiane_dos_Santos_13072007.jpg/330px-Daiane_dos_Santos_13072007.jpg',
        bio: 'Ex-ginasta brasileira (real, viva, mulher); campeã mundial no solo ("Brasileirinho") e grande símbolo da ginástica nacional.',
      },
      {
        name: 'Flávia Saraiva',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Flavia_Saraiva_-_Mesacast_BBB_2026.png/330px-Flavia_Saraiva_-_Mesacast_BBB_2026.png',
        bio: 'Ginasta brasileira (real, viva, mulher); medalhista olímpica em Paris 2024 e um dos rostos mais queridos da equipe brasileira.',
      },
      {
        name: 'Bia Souza',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/3%C2%BA_Sargento_Beatriz_Souza.jpg/330px-3%C2%BA_Sargento_Beatriz_Souza.jpg',
        bio: 'Judoca brasileira (real, viva, mulher); campeã olímpica em Paris 2024 na categoria peso pesado (+78 kg).',
      },
      {
        name: 'Rafaela Silva',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Rafaela_Silva_2016.png/330px-Rafaela_Silva_2016.png',
        bio: 'Judoca brasileira (real, viva, mulher); campeã olímpica no Rio 2016, campeã mundial e medalhista em Paris 2024.',
      },
      {
        name: 'Bia Haddad Maia',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Beatriz_Haddad_Maia_RG_2023_cropped.jpg/330px-Beatriz_Haddad_Maia_RG_2023_cropped.jpg',
        bio: 'Tenista brasileira (real, viva, mulher); principal nome do tênis feminino brasileiro recente no circuito mundial (WTA).',
      },
      {
        name: 'Amanda Nunes',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Ceremonial_weigh_ins_-_Amanda_Nunes_vs_Julianna_Pe%C3%B1a_UFC_269_%28cropped%29.jpg/330px-Ceremonial_weigh_ins_-_Amanda_Nunes_vs_Julianna_Pe%C3%B1a_UFC_269_%28cropped%29.jpg',
        bio: 'Ex-lutadora brasileira de MMA (real, viva, mulher); a "Leoa", primeira mulher campeã simultânea de duas categorias no UFC.',
      },
      {
        name: 'Hortência',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Hortensiamarcari29122006.jpg/330px-Hortensiamarcari29122006.jpg',
        bio: 'Ex-jogadora brasileira de basquete (real, viva, mulher); a "Rainha", campeã mundial em 1994 e maior ícone do basquete feminino BR.',
      },
      {
        name: 'Gabi Guimarães',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2022-09-17_Deutschland_gegen_Brasilien_%28Volleyball-Freundschaftsspiel_der_Frauen%29_by_Sandro_Halank%E2%80%93080.jpg/330px-2022-09-17_Deutschland_gegen_Brasilien_%28Volleyball-Freundschaftsspiel_der_Frauen%29_by_Sandro_Halank%E2%80%93080.jpg',
        bio: 'Jogadora brasileira de vôlei (real, viva, mulher); capitã e principal estrela da seleção brasileira feminina de vôlei.',
      },
      {
        name: 'Simone Biles',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Simone_Biles_National_Team_2024.jpg/330px-Simone_Biles_National_Team_2024.jpg',
        bio: 'Ginasta americana (real, viva, mulher); maior ginasta da história olímpica, muito popular no Brasil pela rivalidade amistosa com Rebeca Andrade.',
      },
      {
        name: 'Serena Williams',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Guests_at_the_2026_Met_Gala_209_%28cropped%29.jpg/330px-Guests_at_the_2026_Met_Gala_209_%28cropped%29.jpg',
        bio: 'Ex-tenista americana (real, viva, mulher); lenda do tênis mundial com 23 títulos de Grand Slam em simples.',
      },
      // Homens (12)
      {
        name: 'Ayrton Senna',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Ayrton_Senna_in_the_paddock_before_the_1993_British_Grand_Prix_%2833686752075%29_%28cropped%29.jpg/330px-Ayrton_Senna_in_the_paddock_before_the_1993_British_Grand_Prix_%2833686752075%29_%28cropped%29.jpg',
        bio: 'Piloto brasileiro de Fórmula 1 (real, falecido em 1994, homem); tricampeão mundial e um dos maiores ídolos esportivos do Brasil.',
      },
      {
        name: 'Gustavo Kuerten (Guga)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Guga_Kuerten.jpg/330px-Guga_Kuerten.jpg',
        bio: 'Ex-tenista brasileiro (real, vivo, homem); tricampeão de Roland Garros e ex-número 1 do mundo, famoso pelo coração na quadra.',
      },
      {
        name: 'Gabriel Medina',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Gabriel_Medina_2.jpg/330px-Gabriel_Medina_2.jpg',
        bio: 'Surfista brasileiro (real, vivo, homem); tricampeão mundial de surfe e medalhista olímpico em Paris 2024.',
      },
      {
        name: 'Anderson Silva',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Anderson_Silva.png/330px-Anderson_Silva.png',
        bio: 'Ex-lutador brasileiro de MMA (real, vivo, homem); o "Spider", lendário campeão peso-médio do UFC e referência do MMA brasileiro.',
      },
      {
        name: 'Popó (Acelino Freitas)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/2020_ACELINO_POP%C3%93_FREITAS_CANDIDATO_VICE-PREFEITO_BA_SALVADOR_TSE_%2850000771828%29.jpg/330px-2020_ACELINO_POP%C3%93_FREITAS_CANDIDATO_VICE-PREFEITO_BA_SALVADOR_TSE_%2850000771828%29.jpg',
        bio: 'Ex-boxeador brasileiro (real, vivo, homem); tetracampeão mundial de boxe, muito lembrado também pelas lutas de exibição recentes.',
      },
      {
        name: 'LeBron James',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/LeBron_James_%2851959977144%29_%28cropped2%29.jpg/330px-LeBron_James_%2851959977144%29_%28cropped2%29.jpg',
        bio: 'Jogador americano de basquete (real, vivo, homem); maior pontuador da história da NBA, tetracampeão da liga e tricampeão olímpico.',
      },
      {
        name: 'Oscar Schmidt',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Schmidtoscar_%28cropped%29.jpg/330px-Schmidtoscar_%28cropped%29.jpg',
        bio: 'Ex-jogador brasileiro de basquete (real, vivo, homem); o "Mão Santa", maior cestinha da história do basquete olímpico.',
      },
      {
        name: 'Cesar Cielo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Filhopodium50cropped.jpg/330px-Filhopodium50cropped.jpg',
        bio: 'Ex-nadador brasileiro (real, vivo, homem); campeão olímpico em Pequim 2008 e ex-recordista mundial nos 50m e 100m livre.',
      },
      {
        name: 'Usain Bolt',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Usain_Bolt_Rio_100m_final_2016k.jpg/330px-Usain_Bolt_Rio_100m_final_2016k.jpg',
        bio: 'Ex-velocista jamaicano (real, vivo, homem); o "Raio", homem mais rápido da história (9,58s nos 100m) e multicampeão olímpico.',
      },
      {
        name: 'Michael Jordan',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Michael_Jordan_at_the_White_House_%28cropped%29.jpg/330px-Michael_Jordan_at_the_White_House_%28cropped%29.jpg',
        bio: 'Ex-jogador americano de basquete (real, vivo, homem); maior ícone da história da NBA, hexacampeão pelo Chicago Bulls e marca Air Jordan.',
      },
      {
        name: 'Lewis Hamilton',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_%2854566928382%29_%28cropped%29.jpg/330px-Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_%2854566928382%29_%28cropped%29.jpg',
        bio: 'Piloto britânico de Fórmula 1 (real, vivo, homem); heptacampeão mundial, fã declarado de Senna e cidadão honorário brasileiro.',
      },
      {
        name: 'Mike Tyson',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Mike_Tyson_Photo_Op_GalaxyCon_Austin_2023.jpg/330px-Mike_Tyson_Photo_Op_GalaxyCon_Austin_2023.jpg',
        bio: 'Ex-boxeador americano (real, vivo, homem); lenda dos pesos-pesados com tatuagem no rosto, um dos nomes mais marcantes do boxe mundial.',
      },
    ],
  },
  {
    id: 'so-gente-boa',
    name: 'Só Gente Boa',
    emoji: '😇',
    description: 'As maiores tretas, polêmicas, cancelamentos e figuras virais da web BR.',
    accent: '#FF4D2D',
    cards: [
      // Mulheres (12)
      {
        name: 'Virginia Fonseca',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Virginia_Fonseca_na_CPI_das_BETS_02_%28cropped%29.jpg/330px-Virginia_Fonseca_na_CPI_das_BETS_02_%28cropped%29.jpg',
        bio: 'Influenciadora, empresária (Wepink) e apresentadora brasileira (mulher); lifestyle e polêmicas envolvendo bets, TV e relacionamentos.',
      },
      {
        name: 'Deolane Bezerra',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Deolane_Bezerra.png/330px-Deolane_Bezerra.png',
        bio: 'Advogada e influenciadora brasileira (mulher); ligada à ostentação, barracos na web, ex-Fazenda e investigações sobre jogos online.',
      },
      {
        name: 'Viih Tube',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Viih_Tube_2026.png/330px-Viih_Tube_2026.png',
        bio: 'YouTuber, influenciadora e ex-BBB brasileira (mulher); conhecida por histórico de cancelamentos, maternidade e reality polêmico com funcionários.',
      },
      {
        name: 'Bianca Andrade (Boca Rosa)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Web_Summit_Rio_2025_-_1251_%2854487944998%29.jpg/330px-Web_Summit_Rio_2025_-_1251_%2854487944998%29.jpg',
        bio: 'Empresária de maquiagem, influenciadora e ex-BBB brasileira (mulher); famosa pela marca Boca Rosa e diversas tretas na internet e reality.',
      },
      {
        name: 'Gkay',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Gkay-retornou-ao-programa-de-tata-werneck-tres-anos-apos-participacao-polemica-1757676290088_v2_1x1.png/330px-Gkay-retornou-ao-programa-de-tata-werneck-tres-anos-apos-participacao-polemica-1757676290088_v2_1x1.png',
        bio: 'Humorista e influenciadora brasileira (mulher); criadora da "Farofa da Gkay", frequente em debates sobre estética e atritos com famosos.',
      },
      {
        name: 'Andressa Urach',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Andressa_Urach_IMG_1686_%2824560607221%29_%28cropped%29.jpg/330px-Andressa_Urach_IMG_1686_%2824560607221%29_%28cropped%29.jpg',
        bio: 'Personalidade brasileira da internet e ex-Fazenda (mulher); figura marcante do caos na web, mudanças radicais de fase e conteúdo adulto.',
      },
      {
        name: 'Maíra Cardi',
        imageUrl: 'https://yt3.googleusercontent.com/xHQpOTPZwYMDNVUb82__CZu-qiAsN54-CImvDboP0xthjNk1ibu68rIxg5Q9bN0DppCdOn3HAw=s400-c-k-c0x00ffffff-no-rj',
        bio: 'Coach de emagrecimento e influenciadora brasileira (mulher); famosa por declarações polêmicas sobre alimentação e relacionamentos.',
      },
      {
        name: 'Jade Picon',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Jade_Picon_at_Web_Summit_Rio_2026.jpg/330px-Jade_Picon_at_Web_Summit_Rio_2026.jpg',
        bio: 'Influenciadora de moda, ex-BBB e atriz brasileira (mulher); divide opiniões desde a ida para novelas da TV.',
      },
      {
        name: 'Bia Miranda',
        imageUrl: 'https://yt3.ggpht.com/pO-rMI-WY8hMnA_ZRrTh1U7G833s-aJrVLerll2KMZMUfehMmTRbl8IYUCJn6F5Q19QHAYl8=s400-c-k-c0x00ffffff-no-rj-mo',
        bio: 'Influenciadora e ex-Fazenda brasileira (mulher); presença constante em páginas de fofoca por brigas familiares e divulgação de jogos.',
      },
      {
        name: 'Camila Loures',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Camila_Loures_em_2025.png/330px-Camila_Loures_em_2025.png',
        bio: 'YouTuber e influenciadora brasileira de desafios (mulher); conhecida por vídeos de 24h e cancelamentos virais como a polêmica do Uber.',
      },
      {
        name: 'Kéfera Buchmann',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Kefera_Buchmann_2025_%28cropped%29.png/330px-Kefera_Buchmann_2025_%28cropped%29.png',
        bio: 'Atriz e pioneira do YouTube brasileiro (mulher, canal "5inco Minutos"); frequentemente volta aos debates por opiniões fortes.',
      },
      {
        name: 'Karen Bachini',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Karen_Bachini_2018.png/330px-Karen_Bachini_2018.png',
        bio: 'Influenciadora brasileira de beleza (mulher); conhecida por resenhas ácidas (como a base da Virginia) e controvérsias trabalhistas.',
      },
      // Homens (12)
      {
        name: 'Felca',
        imageUrl: 'https://yt3.googleusercontent.com/GXa1uouxk5bDKKqYZg2PFlqhYiQ3ma8iJles5d1qRpByM7_9JgTiWFVVb5CjW6z6MbhnH45N8g=s400-c-k-c0x00ffffff-no-rj',
        bio: 'YouTuber brasileiro de humor irônico (homem); viralizou testando a base da Virginia, na denúncia sobre adultização e no vídeo sobre fobia social.',
      },
      {
        name: 'Felipe Neto',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Felipe_Neto_at_the_Lady_Night_in_2022_%2801%29.png/330px-Felipe_Neto_at_the_Lady_Night_in_2022_%2801%29.png',
        bio: 'YouTuber e empresário brasileiro (homem); um dos criadores mais polarizadores do país, sempre em embates políticos e tretas na web.',
      },
      {
        name: 'Carlinhos Maia',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Carlinhos_Maia_-_Stories_da_Mansao_2026.png/330px-Carlinhos_Maia_-_Stories_da_Mansao_2026.png',
        bio: 'Influenciador e humorista alagoano (homem); gigante do Instagram, criador do "Rancho do Maia" e famoso pelas polêmicas nos stories.',
      },
      {
        name: 'Hytalo Santos',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/4/4b/Hytalo-Santos-e-preso-em-Sao-Paulo.webp/330px-Hytalo-Santos-e-preso-em-Sao-Paulo.webp',
        bio: 'Influenciador paraibano (homem); esteve no centro de caso de grande repercussão envolvendo a denúncia de adultização feita por Felca.',
      },
      {
        name: 'Davi Brito',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Davi_Brito_-_BBB_24_O_Reencontro.png/330px-Davi_Brito_-_BBB_24_O_Reencontro.png',
        bio: 'Ex-motorista de app baiano e campeão do BBB 24 (homem); figurinha carimbada em páginas de fofoca por polêmicas, bets e o bordão "Calma, calabreso".',
      },
      {
        name: 'Pablo Marçal',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Pablo_Mar%C3%A7al_entrevista_Kim_Kataguiri_%28cropped%29.jpg/330px-Pablo_Mar%C3%A7al_entrevista_Kim_Kataguiri_%28cropped%29.jpg',
        bio: 'Empresário, coach e influenciador brasileiro (homem); domina cortes virais na internet, palestras polêmicas e disputas políticas.',
      },
      {
        name: 'Monark',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Bruno_Aiub_%28Monark%29_%28cropped%29.jpg/330px-Bruno_Aiub_%28Monark%29_%28cropped%29.jpg',
        bio: 'Ex-apresentador de podcast (Flow) e YouTuber brasileiro (homem); referência em cancelamentos e polêmicas sobre liberdade de expressão.',
      },
      {
        name: 'Toguro',
        imageUrl: 'https://yt3.googleusercontent.com/2LuMRsDd0uHGpWQfWH7Iik4pJMC2PC6pEmi9iIk4ebs0xFmeh3s_rx0FYLemFql7hwXMQufMew=s400-c-k-c0x00ffffff-no-rj',
        bio: 'Influenciador brasileiro (homem); criador da "Mansão Maromba", famoso pelos memes ("Em pleno 2022...") e diversas polêmicas na web.',
      },
      {
        name: 'Renato Cariani',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Renato_Cariani.png/330px-Renato_Cariani.png',
        bio: 'Influenciador fitness e empresário brasileiro (homem); um dos maiores nomes da musculação no país, ganhou forte repercussão após investigações policiais.',
      },
      {
        name: 'Thiago Nigro (Primo Rico)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Thiago_Nigro%2C_criador_do_canal_O_Primo_Rico.png/330px-Thiago_Nigro%2C_criador_do_canal_O_Primo_Rico.png',
        bio: 'Influenciador brasileiro de finanças (homem); polarizador pelas falas sobre dinheiro e riqueza e pelo casamento com Maíra Cardi.',
      },
      {
        name: 'Julio Cocielo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/J%C3%BAlio_Cocielo_em_2024.jpg/330px-J%C3%BAlio_Cocielo_em_2024.jpg',
        bio: 'YouTuber brasileiro veterano (homem, Canal Canalha); famoso por vlogs de humor e marcado por um dos maiores cancelamentos do Twitter/X no Brasil.',
      },
      {
        name: 'Luva de Pedreiro',
        imageUrl: 'https://yt3.googleusercontent.com/G3d2qZYifpsQoWIzZLg7k-fmK4lH4oa5Syd21udPPlFIJ9hsXMzHNoaz2sE6TN4uH-67cW_bug=s400-c-k-c0x00ffffff-no-rj',
        bio: 'Influenciador baiano de futebol (homem); fenômeno viral do bordão "Receba!", marcado por brigas judiciais com ex-empresário e polêmicas pessoais.',
      },
    ],
  },
  {
    id: 'streamers-internet',
    name: 'Streamers & Internet',
    emoji: '🎙️',
    description: 'Lives, podcasts, gamers, youtubers e grandes criadores da internet.',
    accent: '#2541FF',
    cards: [
      {
        name: 'Casimiro (Cazé)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Casimiro.png/330px-Casimiro.png',
        bio: 'Streamer e jornalista esportivo brasileiro (homem), fundador da CazéTV e famoso pelos reacts de comida, futebol e "Meteu essa?".',
      },
      {
        name: 'Gaules',
        imageUrl: 'https://yt3.googleusercontent.com/m6s3UkM_8f4233Ayxq2NEyeJNmSMjZen3aPVhAKRyigEKi-Gw_sUMXysRA_WLEyuwq1Pw1fOVg=s400-c-k-c0x00ffffff-no-rj',
        bio: 'Streamer brasileiro e ex-jogador de CS (homem), líder da "Tribo" e um dos maiores canais da Twitch no mundo transmitindo Counter-Strike.',
      },
      {
        name: 'Alanzoka',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Alanzoka_2021.png/330px-Alanzoka_2021.png',
        bio: 'Streamer e YouTuber brasileiro de games (homem), o "Top 1 from Brazil", famoso pelas gameplays de terror e humor espontâneo.',
      },
      {
        name: 'Cellbit',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Cellbit_com_seu_cachorrinho_%28Eredin%29.png/330px-Cellbit_com_seu_cachorrinho_%28Eredin%29.png',
        bio: 'Streamer, YouTuber e criador brasileiro (homem), idealizador do RPG "Ordem Paranormal" e de jogos de enigmas e mistério.',
      },
      {
        name: 'Whindersson Nunes',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Whindersson_2021.png/330px-Whindersson_2021.png',
        bio: 'Humorista, YouTuber e boxeador amador piauiense (homem), um dos maiores canais da história do YouTube brasileiro.',
      },
      {
        name: 'Diogo Defante',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Diogo_Defante_-_por_Marcelo_Alvarenga.jpg/330px-Diogo_Defante_-_por_Marcelo_Alvarenga.jpg',
        bio: 'Humorista, repórter do caos e músico carioca (homem), famoso pelo quadro "Repórter Doidão" e entrevistas surreais na rua.',
      },
      {
        name: 'Nobru',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Nobru_no_PodDelas_2026.png/330px-Nobru_no_PodDelas_2026.png',
        bio: 'Streamer, empresário e ex-pro player brasileiro de Free Fire (homem), campeão mundial e cofundador da equipe Fluxo.',
      },
      {
        name: 'Iberê (Manual do Mundo)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/CPBR14_%2852531831354%29_%28cropped%29.jpg/330px-CPBR14_%2852531831354%29_%28cropped%29.jpg',
        bio: 'Jornalista e YouTuber brasileiro (homem), apresentador do "Manual do Mundo", famoso por experiências científicas, curiosidades e submarino.',
      },
      {
        name: 'Luccas Neto',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Luccas_Neto_em_2024_%28cropped_3x4%29.jpg/330px-Luccas_Neto_em_2024_%28cropped_3x4%29.jpg',
        bio: 'YouTuber e empresário brasileiro (homem), irmão de Felipe Neto, fenômeno do público infantil (famoso também pelo meme da banheira de Nutella).',
      },
      {
        name: 'Jovem Nerd',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Jovem_Nerd_%28cropped%29.jpg/330px-Jovem_Nerd_%28cropped%29.jpg',
        bio: 'Alexandre Ottoni (homem, brasileiro), cofundador do portal Jovem Nerd e do Nerdcast, ícone da cultura pop e nerd no Brasil.',
      },
      {
        name: 'Igor 3K (Flow)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Igor_Coelho_Web_Summit_2026.jpg/330px-Igor_Coelho_Web_Summit_2026.jpg',
        bio: 'Apresentador e criador brasileiro (homem), comandante do Flow Podcast e um dos pioneiros do formato mesacast no Brasil.',
      },
      {
        name: 'Igão & Mítico (Podpah)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/c/ce/Podpah.jpg/330px-Podpah.jpg',
        bio: 'Dupla brasileira de apresentadores (homens), criadores do Podpah, um dos maiores podcasts de entrevistas e resenha do país.',
      },
      {
        name: 'Enaldinho',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Enaldinho_2022.png/330px-Enaldinho_2022.png',
        bio: 'YouTuber mineiro (homem), famoso pelos desafios gigantes, brincadeiras com amigos e enorme audiência jovem no YouTube.',
      },
      {
        name: 'Leon & Nilce (Coisa de Nerd)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Coisa_de_Nerd_2022.jpg/330px-Coisa_de_Nerd_2022.jpg',
        bio: 'Casal de YouTubers brasileiros (homem e mulher), criadores dos canais "Coisa de Nerd" e "Cadê a Chave?", sobre games, tecnologia e cotidiano.',
      },
      {
        name: 'Cauê Moura',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/2023-08-11_S%C3%A2mia_Bomfim_no_Desce_a_Letra_Show_08_%28Cau%C3%AA_Moura%29.jpg/330px-2023-08-11_S%C3%A2mia_Bomfim_no_Desce_a_Letra_Show_08_%28Cau%C3%AA_Moura%29.jpg',
        bio: 'YouTuber brasileiro veterano (homem), criador do "Desce a Letra" e coapresentador do "Desce a Letra Show", conhecido pelo estilo ácido.',
      },
      {
        name: 'BRKsEDU',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/BRKsEDU_em_2021.jpg/330px-BRKsEDU_em_2021.jpg',
        bio: 'YouTuber brasileiro pioneiro de games (homem), famoso por séries de gameplay, análises de consoles e o bordão "Bilada".',
      },
      {
        name: 'T3ddy',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/T3ddy_em_2019.jpg/330px-T3ddy_em_2019.jpg',
        bio: 'YouTuber brasileiro de entretenimento e humor (homem), famoso pelos reacts, memes de comunidade e vídeos diários para milhões de inscritos.',
      },
      {
        name: 'Luba',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Luba-2017.png/330px-Luba-2017.png',
        bio: 'YouTuber e streamer brasileiro (homem, LubaTV), conhecido pelos reacts de histórias do Reddit, humor leve e "Turma".',
      },
      {
        name: 'Felipe Castanhari',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Felipe_Castanhari_em_2024_%283x4%29.jpg/330px-Felipe_Castanhari_em_2024_%283x4%29.jpg',
        bio: 'YouTuber e apresentador brasileiro (homem), criador do "Canal Nostalgia" com documentários de história, ciência e cultura pop.',
      },
      {
        name: 'Átila Iamarino',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Atila_Iamarino%2C_September_2024.jpg/330px-Atila_Iamarino%2C_September_2024.jpg',
        bio: 'Biólogo e divulgador científico brasileiro (homem), ficou nacionalmente famoso pelas lives e vídeos de ciência no YouTube.',
      },
      {
        name: 'Blogueirinha',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Blogueirinha_setembro_de_2022.png/330px-Blogueirinha_setembro_de_2022.png',
        bio: 'Personagem de humor criada pelo ator brasileiro Bruno Matos, famosa pelo talk show "De Frente com Blogueirinha" cheio de ironia e alfinetadas.',
      },
      {
        name: 'MrBeast',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/MrBeast_in_2026_%28cropped_4%29.png/330px-MrBeast_in_2026_%28cropped_4%29.png',
        bio: 'Maior YouTuber do mundo (americano, homem), famoso por desafios milionários, megaproduções de estilo Round 6 e filantropia.',
      },
      {
        name: 'IShowSpeed',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/IShowSpeed_at_Chinatown_%28Portrait%29_03.jpg/330px-IShowSpeed_at_Chinatown_%28Portrait%29_03.jpg',
        bio: 'Streamer americano (homem), famoso pelas reações explosivas, latidos, obsessão por Cristiano Ronaldo e viagens caóticas pelo mundo.',
      },
      {
        name: 'PewDiePie',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Pewdiepie_head_shot_%283x4_cropped%29.jpg/330px-Pewdiepie_head_shot_%283x4_cropped%29.jpg',
        bio: 'YouTuber sueco (homem), pioneiro mundial das gameplays e humor na internet que liderou o YouTube por anos.',
      },
    ],
  },
  {
    id: 'filmes',
    name: 'Filmes',
    emoji: '🎬',
    description: 'Heróis, vilões e personagens inesquecíveis do cinema mundial e brasileiro.',
    accent: '#FFE047',
    cards: [
      {
        name: 'Capitão Nascimento',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Wagner_Moura-6546_%283x4%29.jpg/330px-Wagner_Moura-6546_%283x4%29.jpg',
        bio: 'Personagem fictício brasileiro do filme "Tropa de Elite" (Wagner Moura), comandante do BOPE famoso por "Pede pra sair!" e "Faca na caveira".',
      },
      {
        name: 'Chicó (Auto da Compadecida)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Selton_Mello-68515_%28cropped%29.jpg/330px-Selton_Mello-68515_%28cropped%29.jpg',
        bio: 'Personagem fictício brasileiro de "O Auto da Compadecida" (Selton Mello), mentiroso romântico famoso por "Não sei, só sei que foi assim!".',
      },
      {
        name: 'João Grilo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Matheus_Nachtergaele_2024.jpg/330px-Matheus_Nachtergaele_2024.jpg',
        bio: 'Protagonista fictício brasileiro de "O Auto da Compadecida" (Matheus Nachtergaele), sertanejo esperto que engana todo mundo para sobreviver.',
      },
      {
        name: 'Shrek',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/e/e6/Shrek_Poster.jpg/330px-Shrek_Poster.jpg',
        bio: 'Ogro verde fictício da animação da DreamWorks, ranzinza que vive no pântano com o Burro e a princesa Fiona.',
      },
      {
        name: 'Homem-Aranha',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/2/21/Web_of_Spider-Man_Vol_1_129-1.png/330px-Web_of_Spider-Man_Vol_1_129-1.png',
        bio: 'Super-herói fictício da Marvel (Peter Parker), jovem de Nova York picado por aranha radioativa que solta teias e escala paredes.',
      },
      {
        name: 'Batman',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/c7/Batman_Infobox.jpg/330px-Batman_Infobox.jpg',
        bio: 'Super-herói fictício da DC (Bruce Wayne), bilionário sem superpoderes que combate o crime em Gotham City vestido de morcego.',
      },
      {
        name: 'Darth Vader',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/en/thumb/0/0b/Darth_Vader_in_The_Empire_Strikes_Back.jpg/330px-Darth_Vader_in_The_Empire_Strikes_Back.jpg',
        bio: 'Vilão icônico de "Star Wars" (Anakin Skywalker), veste armadura preta, respira pesado, usa sabre de luz vermelho e a Força.',
      },
      {
        name: 'Coringa',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/1/1a/Joker_%28DC_Comics%29.jpg/330px-Joker_%28DC_Comics%29.jpg',
        bio: 'Maior vilão do Batman (DC Comics, fictício), palhaço psicopata de cabelo verde e sorriso macabro, agente do caos em Gotham.',
      },
      {
        name: 'Deadpool',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/b/b9/Deadpool.jpg/330px-Deadpool.jpg',
        bio: 'Anti-herói fictício da Marvel (Wade Wilson), mercenário tagarela de uniforme vermelho que tem fator de cura e quebra a quarta parede.',
      },
      {
        name: 'Harry Potter',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Daniel_Radcliffe_as_Harry_Potter.jpg/330px-Daniel_Radcliffe_as_Harry_Potter.jpg',
        bio: 'Bruxo fictício protagonista da saga de mesmo nome, jovem inglês de óculos redondos e cicatriz de raio na testa que estuda em Hogwarts.',
      },
      {
        name: 'Homem de Ferro',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/5/59/Iron_Man_%282020%29.png/330px-Iron_Man_%282020%29.png',
        bio: 'Super-herói fictício da Marvel (Tony Stark), gênio bilionário que cria armaduras tecnológicas vermelha e dourada nos Vingadores.',
      },
      {
        name: 'Capitão América',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/b/bc/Steven_Rogers_%28Earth-616%29.jpg/330px-Steven_Rogers_%28Earth-616%29.jpg',
        bio: 'Super-herói fictício da Marvel (Steve Rogers), supersoldado da 2ª Guerra que luta com um escudo indestrutível de vibranium.',
      },
      {
        name: 'Thanos',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/0/03/Thanos_por_Jim_Starlin.png/330px-Thanos_por_Jim_Starlin.png',
        bio: 'Supervilão roxo gigante da Marvel (fictício), obcecado pelas Joias do Infinito para estalar os dedos e eliminar metade do universo.',
      },
      {
        name: 'Wolverine',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/a/a6/Wolverine_%28X_Lives_of_Wolverine_n%C2%BA5%3B_2022%29.jpg/330px-Wolverine_%28X_Lives_of_Wolverine_n%C2%BA5%3B_2022%29.jpg',
        bio: 'Super-herói mutante fictício dos X-Men (Logan), canadense rabugento com garras retráteis de adamantium e regeneração.',
      },
      {
        name: 'Gandalf',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/GANDALF.jpg/330px-GANDALF.jpg',
        bio: 'Mago sábio de barba longa de "O Senhor dos Anéis" (fictício), guia a Sociedade do Anel e é famoso por "Você não passará!".',
      },
      {
        name: 'Indiana Jones',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/8/8e/Indiana_Jones_in_Raiders_of_the_Lost_Ark.jpg/330px-Indiana_Jones_in_Raiders_of_the_Lost_Ark.jpg',
        bio: 'Arqueólogo aventureiro fictício do cinema (Harrison Ford), usa chapéu fedora, chicote e enfrenta nazistas em busca de relíquias.',
      },
      {
        name: 'Rocky Balboa',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Rocky_vs._Thunderlips_%28cropped_to_Rocky%29.jpg/330px-Rocky_vs._Thunderlips_%28cropped_to_Rocky%29.jpg',
        bio: 'Boxeador fictício da Filadélfia (Sylvester Stallone), azarão que treina subindo escadarias ao som de trilha épica até virar campeão.',
      },
      {
        name: 'Forrest Gump',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/TomHanksPrincEdw031223_%2811_of_41%29_%28cropped%29.jpg/330px-TomHanksPrincEdw031223_%2811_of_41%29_%28cropped%29.jpg',
        bio: 'Personagem fictício do cinema (Tom Hanks), americano ingênuo de bom coração que atravessa momentos históricos e corre sem parar ("Corre, Forrest!").',
      },
      {
        name: 'Voldemort',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/en/thumb/2/2a/Voldemort_book_and_film.jpg/330px-Voldemort_book_and_film.jpg',
        bio: 'Maior bruxo das trevas de "Harry Potter" (fictício), "Aquele-Que-Não-Deve-Ser-Nomeado", careca, sem nariz e inimigo de Harry.',
      },
      {
        name: 'Yoda',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/6/6f/Yoda_Attack_of_the_Clones.png/330px-Yoda_Attack_of_the_Clones.png',
        bio: 'Mestre Jedi verde baixinho e sábio de "Star Wars" (fictício), tem mais de 800 anos, orelhas pontudas e fala com a ordem das palavras invertida.',
      },
      {
        name: 'Hulk',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/a/aa/Hulk_%28circa_2019%29.png/330px-Hulk_%28circa_2019%29.png',
        bio: 'Super-herói fictício da Marvel (Bruce Banner), cientista que se transforma em um monstro verde gigante superforte quando fica com raiva.',
      },
      {
        name: 'Mulher-Maravilha',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/f/f6/Mulher-Maravilha.jpg/330px-Mulher-Maravilha.jpg',
        bio: 'Super-heroína fictícia da DC (Diana Prince), princesa guerreira amazona com Laço da Verdade, braceletes e escudo.',
      },
      {
        name: 'Barbie',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Margot_Robbie_Wuthering_Heights_premiere.jpg/330px-Margot_Robbie_Wuthering_Heights_premiere.jpg',
        bio: 'Boneca icônica e protagonista do filme "Barbie" (Margot Robbie), símbolo cor-de-rosa que sai da Barbielândia para o mundo real.',
      },
      {
        name: 'Neo (Matrix)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg/330px-Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg',
        bio: 'Protagonista fictício da trilogia "Matrix" (Keanu Reeves), hacker escolhido que descobre viver numa simulação e desvia de balas em câmera lenta.',
      },
    ],
  },
  {
    id: 'series',
    name: 'Séries',
    emoji: '📺',
    description: 'Personagens marcantes das maiores séries e desenhos da TV e streaming.',
    accent: '#A855F7',
    cards: [
      {
        name: 'Walter White',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Bryan_Cranston_Breaking_Bad_panel_at_2012_Comic-Con.jpg/330px-Bryan_Cranston_Breaking_Bad_panel_at_2012_Comic-Con.jpg',
        bio: 'Protagonista fictício de "Breaking Bad" (Bryan Cranston), professor de química com câncer que vira o chefão Heisenberg de metanfetamina.',
      },
      {
        name: 'Jesse Pinkman',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Aaron_Paul_%287598828942%29.jpg/330px-Aaron_Paul_%287598828942%29.jpg',
        bio: 'Personagem fictício de "Breaking Bad" (Aaron Paul), ex-aluno e parceiro de Walter White no tráfico, famoso pelo bordão "Yo, Mr. White!".',
      },
      {
        name: 'Saul Goodman',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Bob_Odenkirk_as_Saul_Goodman_during_shooting_Breaking_Bad.jpg/330px-Bob_Odenkirk_as_Saul_Goodman_during_shooting_Breaking_Bad.jpg',
        bio: 'Advogado malandro fictício de "Breaking Bad" e "Better Call Saul" (Bob Odenkirk), especialista em tirar criminosos de enrascadas.',
      },
      {
        name: 'Wandinha Addams',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Wednesday_Addams_1964.jpg/330px-Wednesday_Addams_1964.jpg',
        bio: 'Personagem gótica fictícia de "A Família Addams" e da série "Wandinha", jovem sombria de duas tranças que odeia cores e alegria.',
      },
      {
        name: 'Chaves',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Roberto_G%C3%B3mez_Bola%C3%B1os_como_El_Chavo.jpg/330px-Roberto_G%C3%B3mez_Bola%C3%B1os_como_El_Chavo.jpg',
        bio: 'Menino órfão fictício da clássica série mexicana (Roberto Bolaños), vive na vila, ama sanduíche de presunto e solta "Foi sem querer querendo!".',
      },
      {
        name: 'Julius (Todo Mundo Odeia o Chris)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Terry_Crews_by_Gage_Skidmore_5.jpg/330px-Terry_Crews_by_Gage_Skidmore_5.jpg',
        bio: 'Pai fictício de Chris (Terry Crews), trabalhador de dois empregos famoso pela economia extrema ("Se eu não comprar nada, o desconto é maior").',
      },
      {
        name: 'Chris (Todo Mundo Odeia o Chris)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Tyler_James_Williams_at_Televerse_2026.jpg/330px-Tyler_James_Williams_at_Televerse_2026.jpg',
        bio: 'Protagonista adolescente fictício da série (inspirada em Chris Rock), garoto azarado do Brooklyn que sofre na escola e em casa.',
      },
      {
        name: 'Bob Esponja',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/SpongeBob_SquarePants_with_2023_Nickelodeon_Logo.png/330px-SpongeBob_SquarePants_with_2023_Nickelodeon_Logo.png',
        bio: 'Esponja-do-mar amarela fictícia da animação, mora num abacaxi na Fenda do Biquíni, frita hambúrgueres de siri e é melhor amigo do Patrick.',
      },
      {
        name: 'Pica-Pau',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/3/3f/Woody_Woodpecker.png/330px-Woody_Woodpecker.png',
        bio: 'Pássaro fictício de topete vermelho dos desenhos clássicos, travesso, biruta e dono de uma das risadas mais famosas da TV.',
      },
      {
        name: 'Homer Simpson',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/0/02/Homer_Simpson_2006.png/330px-Homer_Simpson_2006.png',
        bio: 'Pai fictício da animação "Os Simpsons", careca amarelo que trabalha numa usina nuclear, ama rosquinhas, cerveja Duff e grita "D\'oh!".',
      },
      {
        name: 'Bart Simpson',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/pt/thumb/a/aa/Bart_Simpson_200px.png/330px-Bart_Simpson_200px.png',
        bio: 'Filho mais velho fictício de "Os Simpsons", garoto rebelde de cabelo espetado que anda de skate e faz pegadinhas.',
      },
      {
        name: 'Eleven (Stranger Things)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Millie_Bobby_Brown_2025_%281%29.png/330px-Millie_Bobby_Brown_2025_%281%29.png',
        bio: 'Protagonista fictícia de "Stranger Things" (Millie Bobby Brown), garota com poderes telecinéticos que escapa de um laboratório e ama waffles.',
      },
      {
        name: 'Thomas Shelby',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Cillian_Murphy_at_the_London_premier_of_Steve_in_September_2025_%28cropped%29.jpg/330px-Cillian_Murphy_at_the_London_premier_of_Steve_in_September_2025_%28cropped%29.jpg',
        bio: 'Protagonista fictício de "Peaky Blinders" (Cillian Murphy), líder frio e calculista de uma gangue de Birmingham pós-1ª Guerra Mundial.',
      },
      {
        name: 'Professor (La Casa de Papel)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/%C3%81lvaro_Morte%2C_2020_%28cropped%29.jpg/330px-%C3%81lvaro_Morte%2C_2020_%28cropped%29.jpg',
        bio: 'Mente brilhante fictícia da série espanhola "La Casa de Papel" (Álvaro Morte), planeja assaltos épicos à Casa da Moeda e ao Banco da Espanha.',
      },
      {
        name: 'Michael Scott',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Steve_Carell_-_The_40-Year-Old-Virgin.jpg/330px-Steve_Carell_-_The_40-Year-Old-Virgin.jpg',
        bio: 'Chefe sem noção fictício da série "The Office" (Steve Carell), gerente regional da Dunder Mifflin que quer ser o melhor amigo de todos.',
      },
      {
        name: 'Dwight Schrute',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Rainn_Wilson_Photo_Op_GalaxyCon_Richmond_2025_%28cropped%29.jpg/330px-Rainn_Wilson_Photo_Op_GalaxyCon_Richmond_2025_%28cropped%29.jpg',
        bio: 'Personagem excêntrico fictício de "The Office" (Rainn Wilson), vendedor de papel obcecado por regras, fazenda de beterraba e artes marciais.',
      },
      {
        name: 'Sheldon Cooper',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/JimParsons-byPhilipRomano.jpg/330px-JimParsons-byPhilipRomano.jpg',
        bio: 'Físico teórico genial e excêntrico de "The Big Bang Theory" (Jim Parsons), cheio de manias, sem filtro social e dono do bordão "Bazinga!".',
      },
      {
        name: 'Joey Tribbiani',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Matt_LeBlanc%2C_Arqiva_British_Academy_Television_Awards%2C_2013.jpg/330px-Matt_LeBlanc%2C_Arqiva_British_Academy_Television_Awards%2C_2013.jpg',
        bio: 'Ator galã e atrapalhado de "Friends" (Matt LeBlanc), ama comida, nunca divide batata frita e usa a cantada "How you doin\'?".',
      },
      {
        name: 'Rachel Green',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/JenniferAnistonHWoFFeb2012.jpg/330px-JenniferAnistonHWoFFeb2012.jpg',
        bio: 'Personagem fictícia de "Friends" (Jennifer Aniston), foge do casamento no 1º episódio, vira garçonete e constrói carreira na moda.',
      },
      {
        name: 'Jon Snow',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Kit_harrington_by_sachyn_mital_%28cropped_2%29.jpg/330px-Kit_harrington_by_sachyn_mital_%28cropped_2%29.jpg',
        bio: 'Personagem fictício de "Game of Thrones" (Kit Harington), da Patrulha da Noite e do Norte, famoso pela frase "Você não sabe de nada, Jon Snow".',
      },
      {
        name: 'Daenerys Targaryen',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Emilia_Clarke_at_the_2023_Harper%27s_Bazaar_Women_of_the_Year_Awards.jpg/330px-Emilia_Clarke_at_the_2023_Harper%27s_Bazaar_Women_of_the_Year_Awards.jpg',
        bio: 'Personagem fictícia de "Game of Thrones" (Emilia Clarke), a "Mãe dos Dragões" de cabelos platinados que busca o Trono de Ferro.',
      },
      {
        name: 'Dr. House',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Hugh_Laurie%2C_from_a_bit_of_Fry_%26_Laurie%2C_http---en.wikipedia.org-wiki-Hugh_laurie_%289450843901%29_%28cropped%29.jpg/330px-Hugh_Laurie%2C_from_a_bit_of_Fry_%26_Laurie%2C_http---en.wikipedia.org-wiki-Hugh_laurie_%289450843901%29_%28cropped%29.jpg',
        bio: 'Médico brilhante e rabugento da série "House" (Hugh Laurie), manca usando bengala, resolve casos impossíveis e diz "Todo mundo mente".',
      },
      {
        name: 'Capitão Pátria (Homelander)',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Antony_Starr_by_Gage_Skidmore.jpg/330px-Antony_Starr_by_Gage_Skidmore.jpg',
        bio: 'Vilão fictício de "The Boys" (Antony Starr), super-herói parecido com o Superman mas narcisista, sádico e desequilibrado.',
      },
      {
        name: 'Dexter Morgan',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Michael_C._Hall_2011.jpg/330px-Michael_C._Hall_2011.jpg',
        bio: 'Protagonista fictício da série "Dexter" (Michael C. Hall), perito forense de Miami que leva vida dupla como serial killer de criminosos.',
      },
    ],
  },
  {
    id: 'animes',
    name: 'Animes',
    emoji: '⛩️',
    description: 'Protagonistas, rivais e lendas dos maiores animes de todos os tempos.',
    accent: '#F97316',
    cards: [
      {
        name: 'Naruto Uzumaki',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b17-phjcWCkRuIhu.png',
        bio: 'Protagonista ninja de "Naruto" (fictício, masculino), órfão loiro de roupa laranja com a Raposa de Nove Caudas que sonha em ser Hokage.',
      },
      {
        name: 'Sasuke Uchiha',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b13-SISLEw1oAD7a.png',
        bio: 'Rival e melhor amigo de Naruto (fictício, masculino), sobrevivente do clã Uchiha com olhos Sharingan movido por vingança.',
      },
      {
        name: 'Kakashi Hatake',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b85-mkVBh2yjxjmx.png',
        bio: 'Sensei do Time 7 em "Naruto" (fictício, masculino), ninja de cabelo prateado, máscara no rosto e Sharingan escondido sob a bandana.',
      },
      {
        name: 'Goku',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/246-wsRRr6z1kii8.png',
        bio: 'Protagonista Saiyajin de "Dragon Ball" (fictício, masculino), guerreiro alegre que ama lutar, comer, solta Kamehameha e vira Super Saiyajin.',
      },
      {
        name: 'Vegeta',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b913-NIFkKazWM8VO.png',
        bio: 'Príncipe dos Saiyajins em "Dragon Ball" (fictício, masculino), rival orgulhoso de Goku famoso por "É de mais de 8000!".',
      },
      {
        name: 'Monkey D. Luffy',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b40-MNypXsxSRb1R.png',
        bio: 'Protagonista pirata de "One Piece" (fictício, masculino), usa chapéu de palha, tem corpo de borracha e quer ser o Rei dos Piratas.',
      },
      {
        name: 'Roronoa Zoro',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b62-S7oAeA9WInjV.png',
        bio: 'Espadachim de cabelo verde de "One Piece" (fictício, masculino), usa três espadas (uma na boca) e tem um péssimo senso de direção.',
      },
      {
        name: 'Satoru Gojo',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b127691-9zqh1xpIubn7.png',
        bio: 'Feiticeiro mais forte de "Jujutsu Kaisen" (fictício, masculino), professor de cabelo branco e venda nos olhos azuis brilhantes.',
      },
      {
        name: 'Yuji Itadori',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b127212-FVm2tD0erQ5B.png',
        bio: 'Protagonista de "Jujutsu Kaisen" (fictício, masculino), estudante superforte que engole um dedo amaldiçoado e hospeda Sukuna.',
      },
      {
        name: 'Tanjiro Kamado',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b126071-BTNEc1nRIv68.png',
        bio: 'Protagonista de "Demon Slayer" (fictício, masculino), jovem bondoso de quimono xadrez verde e preto que caça demônios para curar a irmã.',
      },
      {
        name: 'Nezuko Kamado',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b127518-NRlq1CQ1v1ro.png',
        bio: 'Irmã de Tanjiro em "Demon Slayer" (fictícia, feminina), transformada em demônio mas protege humanos, anda numa caixa com bambu na boca.',
      },
      {
        name: 'Eren Yeager',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b40882-dsj7IP943WFF.jpg',
        bio: 'Protagonista de "Attack on Titan" (fictício, masculino), jovem obcecado por liberdade que pode se transformar no Titã de Ataque.',
      },
      {
        name: 'Levi Ackerman',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b45627-CR68RyZmddGG.png',
        bio: 'Capitão da Tropa de Exploração em "Attack on Titan" (fictício, masculino), soldado baixinho, frio, obcecado por limpeza e letal contra titãs.',
      },
      {
        name: 'Light Yagami',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b80-26EhwSsSqQ50.png',
        bio: 'Protagonista/vilão de "Death Note" (fictício, masculino), estudante genial que encontra um caderno mortal e assume a identidade de Kira.',
      },
      {
        name: 'L (Death Note)',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b71-1W4panC53vfs.png',
        bio: 'Detetive genial e excêntrico de "Death Note" (fictício, masculino), senta agachado, come muitos doces e caça o assassino Kira.',
      },
      {
        name: 'Ichigo Kurosaki',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b5-a7bkJgjhhigE.png',
        bio: 'Protagonista de "Bleach" (fictício, masculino), adolescente de cabelo laranja que vira Shinigami Substituto com uma espada gigante.',
      },
      {
        name: 'Saitama',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b73935-ON5d0mAcrItd.jpg',
        bio: 'Protagonista careca de "One-Punch Man" (fictício, masculino), herói de capa branca e roupa amarela que derrota qualquer inimigo com um só soco.',
      },
      {
        name: 'Izuku Midoriya (Deku)',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b89028-8w1I9o1ISHMg.png',
        bio: 'Protagonista de "My Hero Academia" (fictício, masculino), garoto de cabelo verde que nasceu sem poder e herdou o One For All de All Might.',
      },
      {
        name: 'Edward Elric',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b11-TA5Nuk7EDUZG.jpg',
        bio: 'Protagonista de "Fullmetal Alchemist" (fictício, masculino), alquimista loiro de capa vermelha com braço e perna mecânicos que odeia ser chamado de baixinho.',
      },
      {
        name: 'Gon Freecss',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b30-lyFExKyDhefc.jpg',
        bio: 'Protagonista otimista de "Hunter x Hunter" (fictício, masculino), garoto de roupa verde que vira Hunter para encontrar o pai desaparecido.',
      },
      {
        name: 'Killua Zoldyck',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b27-Z5O02kQUydpT.jpg',
        bio: 'Melhor amigo de Gon em "Hunter x Hunter" (fictício, masculino), garoto de cabelo branco vindo de uma família de assassinos que usa poderes elétricos.',
      },
      {
        name: 'Ash Ketchum',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b2473-JDoo3I82Km4l.png',
        bio: 'Treinador protagonista do anime "Pokémon" (fictício, masculino), garoto de boné da cidade de Pallet que viaja com Pikachu para ser Mestre Pokémon.',
      },
      {
        name: 'Pikachu',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/b3891-edgrZOgCJ9do.jpg',
        bio: 'Mascote elétrico amarelo de "Pokémon" (fictício), companheiro inseparável de Ash com bochechas vermelhas e golpe Choque do Trovão.',
      },
      {
        name: 'Seiya de Pégaso',
        imageUrl: 'https://s4.anilist.co/file/anilistcdn/character/large/2285.jpg',
        bio: 'Protagonista de "Cavaleiros do Zodíaco" (fictício, masculino), cavaleiro de bronze que protege Atena gritando "Meteoro de Pégaso!".',
      },
    ],
  },
  {
    id: 'famosos-subcelebridades',
    name: 'Famosos & Subcelebridades',
    emoji: '✨',
    description: 'Cantores, apresentadores, ícones da música e celebridades do Brasil.',
    accent: '#FF6BD6',
    cards: [
      {
        name: 'Anitta',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/27th_Latin_GRAMMY_Awards_-_Red_Carpet_0163-_Anitta_%28cropped%29.jpg/330px-27th_Latin_GRAMMY_Awards_-_Red_Carpet_0163-_Anitta_%28cropped%29.jpg',
        bio: 'Cantora e empresária carioca (real, viva, mulher), estrela internacional do funk e pop brasileiro ("Show das Poderosas", "Envolver").',
      },
      {
        name: 'Silvio Santos',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Silvio_Santos_em_maio_de_2019.jpg/330px-Silvio_Santos_em_maio_de_2019.jpg',
        bio: 'Maior comunicador da TV brasileira e dono do SBT (real, falecido em 2024, homem), famoso pelo microfone no peito, aviõezinhos e "Ma ôe!".',
      },
      {
        name: 'Xuxa Meneghel',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Xuxa_no_Bar_do_Gog%C3%B3_em_2024.png/330px-Xuxa_no_Bar_do_Gog%C3%B3_em_2024.png',
        bio: 'Apresentadora, cantora e atriz brasileira (real, viva, mulher), eterna "Rainha dos Baixinhos" da nave espacial e das Paquitas.',
      },
      {
        name: 'Zeca Pagodinho',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Abertura_do_Carnaval_2024_%2853519886801%29_%28cropped%29.jpg/330px-Abertura_do_Carnaval_2024_%2853519886801%29_%28cropped%29.jpg',
        bio: 'Cantor e compositor carioca de samba (real, vivo, homem), ícone da cerveja gelada, boemia e sucessos como "Deixa a Vida Me Levar".',
      },
      {
        name: 'Gusttavo Lima',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Gusttavo_Lima_Extrema_-_MG_GL-71.jpg/330px-Gusttavo_Lima_Extrema_-_MG_GL-71.jpg',
        bio: 'Cantor sertanejo brasileiro (real, vivo, homem), chamado de "Embaixador", dono de hits como "Balada (Tchê Tcherere)" e megashows.',
      },
      {
        name: 'Luan Santana',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/2Z9A7852.jpg/330px-2Z9A7852.jpg',
        bio: 'Cantor sertanejo brasileiro (real, vivo, homem), estourou jovem com "Meteoro" e acumula hits românticos no país inteiro.',
      },
      {
        name: 'Luciano Huck',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Luciano_Huck_in_April_2019.jpg/330px-Luciano_Huck_in_April_2019.jpg',
        bio: 'Apresentador brasileiro de TV (real, vivo, homem), comanda o "Domingão com Huck" na Globo (ex-Caldeirão) e é casado com Angélica.',
      },
      {
        name: 'Ivete Sangalo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Ivete_Sangalo_SAM_0058_%2854481946217%29_%28cropped%29.jpg/330px-Ivete_Sangalo_SAM_0058_%2854481946217%29_%28cropped%29.jpg',
        bio: 'Cantora baiana de axé e pop (real, viva, mulher), energia máxima no Carnaval de Salvador e hits como "Poeira" e "Sorte Grande".',
      },
      {
        name: 'Mano Brown',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Mano_Brown%2C_June_2025.jpg/330px-Mano_Brown%2C_June_2025.jpg',
        bio: 'Rapper paulistano e líder dos Racionais MC\'s (real, vivo, homem), maior referência do rap brasileiro e apresentador do podcast Mano a Mano.',
      },
      {
        name: 'Belo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Belo_In_Concert_2025_%28cropped%29.png/330px-Belo_In_Concert_2025_%28cropped%29.png',
        bio: 'Cantor brasileiro de pagode romântico (real, vivo, homem), ex-vocalista do Soweto e figura frequente no noticiário de celebridades.',
      },
      {
        name: 'Gracyanne Barbosa',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Gracyanne_Barbosa_-_Mesacast_BBB_2025.png/330px-Gracyanne_Barbosa_-_Mesacast_BBB_2025.png',
        bio: 'Modelo fitness, dançarina e ex-BBB brasileira (real, viva, mulher), famosa pelo físico musculoso e pela dieta de 40 ovos por dia.',
      },
      {
        name: 'Padre Fábio de Melo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/F%C3%A1bio_de_Melo_in_2019_02_%28cropped%29.jpg/330px-F%C3%A1bio_de_Melo_in_2019_02_%28cropped%29.jpg',
        bio: 'Sacerdote católico, cantor e escritor brasileiro (real, vivo, homem), muito popular nas redes sociais pelo humor e mensagens.',
      },
      {
        name: 'Ludmilla',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Ludmilla_-_TVZ_2024_%281%29.png/330px-Ludmilla_-_TVZ_2024_%281%29.png',
        bio: 'Cantora carioca de funk, pop e pagode (real, viva, mulher), criadora do projeto "Numanice" e vencedora do Grammy Latino.',
      },
      {
        name: 'Péricles',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/P%C3%A9ricles_-_Lady_Night_-_2025.jpg/330px-P%C3%A9ricles_-_Lady_Night_-_2025.jpg',
        bio: 'Cantor paulista de pagode e samba (real, vivo, homem), ex-Exaltasamba dono de uma das vozes mais potentes e queridas do Brasil.',
      },
      {
        name: 'Rodrigo Faro',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Rodrigo_Faro_2022.png/330px-Rodrigo_Faro_2022.png',
        bio: 'Apresentador e ator brasileiro (real, vivo, homem), famoso pelo "Dança Gatinho" na Record imitando cantores ao vivo.',
      },
      {
        name: 'Juliette',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Juliette_at_Web_Summit_Rio_2026_%28cropped%29.jpg/330px-Juliette_at_Web_Summit_Rio_2026_%28cropped%29.jpg',
        bio: 'Advogada, maquiadora, cantora e campeã do BBB 21 (real, viva, mulher), fenômeno paraibano de seguidores ("cactos") no Brasil.',
      },
      {
        name: 'Marcos Mion',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Marcos_Mion_2021.jpg/330px-Marcos_Mion_2021.jpg',
        bio: 'Apresentador e ator brasileiro (real, vivo, homem), comanda o "Caldeirão" na Globo após passagens marcantes pela MTV e A Fazenda.',
      },
      {
        name: 'Sabrina Sato',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/SabrinaSato2023%282%29.jpg/330px-SabrinaSato2023%282%29.jpg',
        bio: 'Apresentadora, ex-BBB e ícone do Carnaval brasileiro (real, viva, mulher), conhecida pelo carisma, risada marcante e looks extravagantes.',
      },
      {
        name: 'Pabllo Vittar',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Pabllo_Vittar_-_TVZ_2024_%281%29.png/330px-Pabllo_Vittar_-_TVZ_2024_%281%29.png',
        bio: 'Cantora e drag queen brasileira (real, viva), estrela mundial do pop e forró eletrônico ("K.O.", "Sua Cara").',
      },
      {
        name: 'Seu Jorge',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/26_-_Seu_Jorge-002_%2817133102915%29.jpg/330px-26_-_Seu_Jorge-002_%2817133102915%29.jpg',
        bio: 'Cantor, compositor e ator brasileiro (real, vivo, homem), ícone da MPB e samba ("Burguesinha", "Mina do Condomínio") e ator de "Cidade de Deus".',
      },
      {
        name: 'Alcione',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Alcione_SJDR_2025.jpg/330px-Alcione_SJDR_2025.jpg',
        bio: 'Cantora maranhense de samba e MPB (real, viva, mulher), a "Marrom", voz inconfundível de clássicos como "Não Deixe o Samba Morrer".',
      },
      {
        name: 'Gilberto Gil',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/22.05.2026_-_Gilberto_Gil_%28cropped%29.jpg/330px-22.05.2026_-_Gilberto_Gil_%28cropped%29.jpg',
        bio: 'Cantor, compositor e ex-ministro brasileiro (real, vivo, homem), lenda da MPB e da Tropicália, autor de "Aquele Abraço" e "Andar com Fé".',
      },
      {
        name: 'Chorão',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Chor%C3%A3o_Atitude_Riders_2011_%28cropped%29.png/330px-Chor%C3%A3o_Atitude_Riders_2011_%28cropped%29.png',
        bio: 'Cantor e skatista brasileiro (real, falecido em 2013, homem), vocalista lendário da banda Charlie Brown Jr. em Santos.',
      },
      {
        name: 'Marília Mendonça',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Marilia_Mendonca_Pecuaria_de_Goiania_2018_2.jpg/330px-Marilia_Mendonca_Pecuaria_de_Goiania_2018_2.jpg',
        bio: 'Cantora e compositora goiana (real, falecida em 2021, mulher), eterna "Rainha da Sofrência" que revolucionou o sertanejo feminino.',
      },
    ],
  },
  {
    id: 'brasilidades',
    name: 'Brasilidades',
    emoji: '🌴',
    description: 'Comidas icônicas, cultura de rua, objetos de casa e perrengues clássicos do Brasil.',
    accent: '#16A34A',
    cards: [
      // Comida e bebida (6)
      {
        name: 'Pizza com sabores aleatórios',
        imageUrl: '/cards/brasilidades/pizza-aleatoria.jpg',
        bio: 'Comida e bebida: sabores que parecem feitos por uma grávida — strogonoff com batata palha, coração de galinha, sushi ou borda vulcão.',
      },
      {
        name: 'Podrão de madrugada',
        imageUrl: '/cards/brasilidades/podrao.jpg',
        bio: 'Comida e bebida: sanduíche gigante de barraquinha de rua com tudo que tem direito e maionese temperada depois do rolê.',
      },
      {
        name: 'Restaurante por quilo (self-service)',
        imageUrl: '/cards/brasilidades/self-service.jpg',
        bio: 'Comida e bebida: o único lugar onde sushi, feijoada, lasanha e batata frita dividem o mesmo prato.',
      },
      {
        name: 'Açaí com mais acompanhamento do que açaí',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/A%C3%A7a%C3%AD_na_tigela.jpeg/330px-A%C3%A7a%C3%AD_na_tigela.jpeg',
        bio: 'Comida e bebida: copo transbordando leite em pó, leite condensado, paçoca, Nutella e confete.',
      },
      {
        name: 'Pastel de feira com caldo de cana',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Brazilian_pastel.jpg/330px-Brazilian_pastel.jpg',
        bio: 'Comida e bebida: o café da manhã oficial do fim de semana brasileiro na feira livre.',
      },
      {
        name: 'Joelho (salgado)',
        imageUrl: '/cards/brasilidades/joelho.jpg',
        bio: 'Comida e bebida: o salgado assado de presunto e queijo clássico das padarias e lanchonetes cariocas.',
      },
      // Cultura de rua, praia e rolês (9)
      {
        name: 'Torcida organizada',
        imageUrl: '/cards/brasilidades/torcida-organizada.jpg',
        bio: 'Cultura de rua, praia e rolês: bateria, bandeirão, sinalizador e cantoria ininterrupta na arquibancada.',
      },
      {
        name: 'Baile funk',
        imageUrl: '/cards/brasilidades/baile-funk.jpg',
        bio: 'Cultura de rua, praia e rolês: paredão de som, passinho e batidão que nasceram nos morros e subúrbios cariocas.',
      },
      {
        name: 'Carro do ovo (ou da pamonha)',
        imageUrl: '/cards/brasilidades/carro-do-ovo.jpg',
        bio: 'Cultura de rua, praia e rolês: trilha sonora das manhãs no bairro com megafone estourado anunciando ovos ou pamonha.',
      },
      {
        name: 'Aplaudir o pôr do sol no Arpoador',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Arpoador_by_Diego_Baravelli-08345.jpg/330px-Arpoador_by_Diego_Baravelli-08345.jpg',
        bio: 'Cultura de rua, praia e rolês: ritual clássico de fim de tarde em cima da pedra do Arpoador no Rio de Janeiro.',
      },
      {
        name: 'Cachorro caramelo',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Cachorro_na_praia_%282445159815%29.jpg/330px-Cachorro_na_praia_%282445159815%29.jpg',
        bio: 'Cultura de rua, praia e rolês: patrimônio nacional não oficial presente em qualquer esquina ou transmissão ao vivo.',
      },
      {
        name: 'Rua pintada em época de Copa do Mundo',
        imageUrl: '/cards/brasilidades/rua-copa.svg',
        bio: 'Cultura de rua, praia e rolês: bandeirinhas de poste a poste e asfalto inteiro pintado de verde e amarelo.',
      },
      {
        name: 'Bloco de Carnaval de rua',
        imageUrl: '/cards/brasilidades/bloco-carnaval.jpg',
        bio: 'Cultura de rua, praia e rolês: calor extremo, glitter, multidão fantasiada e trio elétrico arrastando o bairro.',
      },
      {
        name: 'Cadeira de plástico branca de bar',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/White_Monobloc_chair.jpg/330px-White_Monobloc_chair.jpg',
        bio: 'Cultura de rua, praia e rolês: empilhada na calçada e ocupada até o último cliente ir embora.',
      },
      {
        name: 'Altinha na beira da praia',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Footvolley_footwork.jpg/330px-Footvolley_footwork.jpg',
        bio: 'Cultura de rua, praia e rolês: roda de bola na areia levada tão a sério quanto final de campeonato.',
      },
      // Objetos e ícones de casa (3)
      {
        name: 'Filtro de barro',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Filtro_de_barro_Paulista.jpg/330px-Filtro_de_barro_Paulista.jpg',
        bio: 'Objeto e ícone de casa: o purificador clássico que deixa a água gelada e gostosa sem gastar energia.',
      },
      {
        name: 'Pote de sorvete com feijão no congelador',
        imageUrl: '/cards/brasilidades/feijao-sorvete.jpg',
        bio: 'Objeto e ícone de casa: a maior quebra de expectativa de qualquer cozinha brasileira.',
      },
      {
        name: 'Prato Duralex marrom',
        imageUrl: '/cards/brasilidades/prato-duralex.jpg',
        bio: 'Objeto e ícone de casa: o prato de vidro âmbar praticamente indestrutível presente na casa de toda avó.',
      },
      // Clima, perrengues e situações (6)
      {
        name: 'Sensação térmica de 50°C (clássico de Bangu)',
        imageUrl: '/cards/brasilidades/calor-bangu.svg',
        bio: 'Clima, perrengues e situações: o famoso "Rio 40 graus" que parece derreter até o asfalto.',
      },
      {
        name: 'Trânsito parado na Avenida Brasil ou Ponte Rio-Niterói',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Traffic_jam_Marginal_Pinheiros_6122_SAO_07_2009.jpg/330px-Traffic_jam_Marginal_Pinheiros_6122_SAO_07_2009.jpg',
        bio: 'Clima, perrengues e situações: o terror clássico de quem precisa cruzar a cidade na hora do rush.',
      },
      {
        name: 'Chuva de verão que alaga a rua em 15 minutos',
        imageUrl: '/cards/brasilidades/chuva-verao.jpg',
        bio: 'Clima, perrengues e situações: sol rachando às 15h e avenida virando rio às 16h.',
      },
      {
        name: 'Voltar pra casa pegar água e a mãe não deixar sair mais',
        imageUrl: '/cards/brasilidades/pegar-agua-mae.svg',
        bio: 'Clima, perrengues e situações: a armadilha clássica da infância brincando na rua.',
      },
      {
        name: 'Falar "já tô saindo" ainda sem ter tomado banho',
        imageUrl: '/cards/brasilidades/ja-to-saindo.svg',
        bio: 'Clima, perrengues e situações: o atraso brasileiro clássico, geralmente seguido de "tô dobrando a esquina".',
      },
      {
        name: '"Na volta a gente compra"',
        imageUrl: '/cards/brasilidades/na-volta-compra.svg',
        bio: 'Clima, perrengues e situações: a promessa universal que toda criança já ouviu (e que nunca acontecia na volta).',
      },
    ],
  },
];

export const DEFAULT_CATEGORY_IDS = DECKS.map((d) => d.id);

export function getDeckSummaries(): DeckSummary[] {
  return DECKS.map((deck) => ({
    id: deck.id,
    name: deck.name,
    emoji: deck.emoji,
    description: deck.description,
    accent: deck.accent,
    count: deck.cards.length,
  }));
}

export function getFullDecks(): DeckWithCards[] {
  return DECKS.map((deck) => ({
    id: deck.id,
    name: deck.name,
    emoji: deck.emoji,
    description: deck.description,
    accent: deck.accent,
    count: deck.cards.length,
    cards: deck.cards.map((card) => ({ ...card })),
  }));
}

export interface DrawnIdentity {
  identity: string;
  imageUrl: string | null;
  bio: string | null;
  categoryName: string;
}

/**
 * Embaralha usando Fisher-Yates e sorteia cartas únicas das categorias escolhidas,
 * evitando repetir identidades já usadas recentemente na sala sempre que houver estoque.
 */
export function drawIdentities(
  categoryIds: string[],
  count: number,
  recentlyUsed: Set<string> = new Set()
): DrawnIdentity[] {
  const activeDecks = DECKS.filter((d) => categoryIds.includes(d.id));
  const selectedDecks = activeDecks.length > 0 ? activeDecks : DECKS;

  const fullPool: DrawnIdentity[] = [];
  for (const deck of selectedDecks) {
    for (const card of deck.cards) {
      fullPool.push({
        identity: card.name,
        imageUrl: card.imageUrl || null,
        bio: card.bio || null,
        categoryName: deck.name,
      });
    }
  }

  const freshPool = fullPool.filter((item) => !recentlyUsed.has(item.identity));
  const poolToUse = freshPool.length >= count ? freshPool : fullPool;

  const shuffled = [...poolToUse];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}
