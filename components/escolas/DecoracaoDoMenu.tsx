import "./decoracao-do-menu.css";

/**
 * FORK ESCOLAS (Oxe ia) — a paisagem do sertão no pé do menu lateral.
 *
 * Só aparece com o template "Sertão" escolhido em Configurações › Aparência
 * (regras em `decoracao-do-menu.css`); sem ele, o bloco fica `display: none` e o
 * menu é exatamente o oficial.
 *
 * Ela NÃO toma espaço dos itens: ocupa só a sobra da coluna do menu e encolhe
 * até sumir quando os itens precisam do lugar. Com pouca sobra, a paisagem
 * diminui inteira (o desenho é largo e mostra mais horizonte quando encolhe);
 * com menos ainda, o cartão sai primeiro e depois a paisagem.
 *
 * Decorativa: `aria-hidden`, sem foco e sem clique.
 */
export function DecoracaoDoMenu() {
  return (
    <div className="escolas-decoracao" aria-hidden="true">
      <div className="escolas-decoracao__cena">
        <svg
          className="escolas-decoracao__paisagem"
          viewBox="0 0 480 190"
          preserveAspectRatio="xMinYMax slice"
          focusable="false"
        >
          {/* dunas, do fundo para a frente */}
          <path
            d="M0 118 C40 104 82 98 124 108 C168 119 205 100 252 102 C300 104 330 118 372 112 C414 106 450 98 480 104 L480 190 L0 190 Z"
            fill="#efd2b8"
          />
          <path
            d="M0 140 C44 126 96 124 146 134 C192 143 222 128 262 126 C310 124 352 140 400 136 C436 133 460 126 480 128 L480 190 L0 190 Z"
            fill="#e9b88f"
          />
          <path
            d="M118 156 C156 142 206 138 252 148 C298 157 344 146 392 148 C430 150 456 156 480 152 L480 190 L118 190 Z"
            fill="#e2a676"
            opacity="0.9"
          />
          {/* cacto (mandacaru) */}
          <g fill="#85865a">
            <rect x="34" y="40" width="17" height="132" rx="8.5" />
            <rect x="17" y="70" width="12" height="48" rx="6" />
            <rect x="17" y="104" width="26" height="13" rx="6.5" />
            <rect x="57" y="60" width="12" height="46" rx="6" />
            <rect x="44" y="94" width="25" height="12" rx="6" />
          </g>
          <g fill="#9c9d70" opacity="0.55">
            <rect x="40" y="48" width="3" height="118" rx="1.5" />
            <rect x="21" y="76" width="2.5" height="32" rx="1.25" />
            <rect x="61" y="66" width="2.5" height="30" rx="1.25" />
          </g>
          {/* arbustos */}
          <g fill="#8a8b5f">
            <circle cx="8" cy="166" r="15" />
            <circle cx="26" cy="170" r="11" />
            <circle cx="66" cy="172" r="9" />
          </g>
          <g fill="#77764d">
            <circle cx="196" cy="166" r="13" />
            <circle cx="214" cy="160" r="16" />
            <circle cx="234" cy="167" r="12" />
            <circle cx="420" cy="166" r="12" />
            <circle cx="438" cy="161" r="14" />
          </g>
          {/* areia da frente */}
          <path d="M0 174 C70 164 150 162 240 170 C320 176 400 166 480 170 L480 190 L0 190 Z" fill="#ece0d2" />
        </svg>
        <div className="escolas-decoracao__cartao">
          <span className="escolas-decoracao__selo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/escolas/oxeia-simbolo-verde.png" alt="" width={26} height={26} />
          </span>
          <span className="escolas-decoracao__frase">Inteligência que aproxima pessoas</span>
        </div>
      </div>
    </div>
  );
}
