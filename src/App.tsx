import { useState } from "react";
import "./App.css";

type ResultadoCobertura = {
  titulo: string;
  riesgos: string[];
  estrategia: string;
  criterio: string[];
  bloomberg: string;
};

function App() {
  const [pregunta, setPregunta] = useState<string>("");
  const [respuesta, setRespuesta] = useState<ResultadoCobertura | null>(null);

  const analizarCaso = () => {
    const texto = pregunta.toLowerCase();

    if (
      texto.includes("agroandes") ||
      texto.includes("café") ||
      texto.includes("cafe") ||
      texto.includes("sacos")
    ) {
      setRespuesta({
        titulo: "Cobertura recomendada para exportadora de café",
        riesgos: [
          "Riesgo de precio del café: si el precio internacional baja, la empresa recibe menos ingresos por sus exportaciones.",
          "Riesgo cambiario USD/COP: si el dólar baja frente al peso colombiano, la empresa recibe menos COP al convertir sus ingresos.",
          "Riesgo de flujo de caja: algunos derivados pueden exigir primas o márgenes que afectan la liquidez."
        ],
        estrategia:
          "La estrategia recomendada es combinar un forward USD/COP con un collar de opciones sobre café. El forward permite asegurar una tasa de cambio futura para una parte de los ingresos esperados en dólares. El collar protege contra una caída del precio del café mediante una opción put y reduce el costo de la prima vendiendo una opción call.",
        criterio: [
          "No se recomienda cubrir el 100% porque el volumen futuro puede variar.",
          "Se sugiere cubrir entre el 60% y el 80% de la exposición trimestral.",
          "El forward da certeza sobre la tasa de cambio.",
          "El collar reduce el costo de la cobertura frente a comprar solo opciones.",
          "La combinación protege los dos riesgos principales: precio del café y USD/COP."
        ],
        bloomberg:
          "En Bloomberg, la empresa puede buscar USDCOP Curncy <GO> para analizar el tipo de cambio. Para matriz de monedas puede usar FXC <GO>. Para commodities, puede revisar el comportamiento histórico y curvas de futuros del café."
      });
      return;
    }

    if (
      texto.includes("export") ||
      texto.includes("exportador") ||
      texto.includes("exportadora") ||
      texto.includes("recibimos dólares") ||
      texto.includes("recibe dólares") ||
      texto.includes("ingresos en dólares") ||
      texto.includes("usd/cop") ||
      texto.includes("usdcop")
    ) {
      setRespuesta({
        titulo: "Cobertura para empresa exportadora",
        riesgos: [
          "Riesgo cambiario: la empresa recibe dólares y puede tener costos en pesos colombianos.",
          "Si el USD/COP baja, los ingresos convertidos a COP disminuyen.",
          "Riesgo de sobrecobertura si se cubre más de lo que realmente se va a recibir."
        ],
        estrategia:
          "La app recomienda usar un forward USD/COP para asegurar una tasa de cambio futura sobre una parte de los ingresos esperados. Si la empresa quiere protegerse, pero también beneficiarse si el dólar sube, puede usar opciones o un collar cambiario.",
        criterio: [
          "Si la empresa quiere certeza, conviene un forward.",
          "Si quiere mantener posibilidad de ganancia, convienen opciones.",
          "Si la prima es alta, puede usar un collar.",
          "La cobertura debe ser parcial si los ingresos futuros no son totalmente seguros.",
          "Para empresas medianas o pequeñas, se recomienda una estrategia simple y fácil de negociar."
        ],
        bloomberg:
          "Para analizar este riesgo en Bloomberg, puede buscar USDCOP Curncy <GO>, revisar la curva forward y comparar plazos de 1, 3, 6 y 12 meses."
      });
      return;
    }

    if (
      texto.includes("import") ||
      texto.includes("importador") ||
      texto.includes("importadora") ||
      texto.includes("pagar en dólares") ||
      texto.includes("pagar dolares") ||
      texto.includes("pagar dólares") ||
      texto.includes("compra en dólares") ||
      texto.includes("maquinaria")
    ) {
      setRespuesta({
        titulo: "Cobertura para empresa importadora",
        riesgos: [
          "Riesgo cambiario: la empresa debe pagar dólares en el futuro.",
          "Si el USD/COP sube, la importación se vuelve más costosa en pesos.",
          "Riesgo de caja si se usan derivados con primas o márgenes altos."
        ],
        estrategia:
          "La app recomienda un forward de compra USD/COP para fijar desde hoy la tasa futura de pago. Si la empresa quiere protegerse, pero beneficiarse si el dólar baja, puede usar una opción call sobre USD o un collar cambiario.",
        criterio: [
          "El forward es útil cuando el pago futuro es seguro.",
          "La opción call protege ante una subida del dólar, pero permite beneficiarse si el dólar baja.",
          "El collar reduce el costo de la prima.",
          "Si la caja es limitada, se recomienda cubrir solo el monto más seguro.",
          "La empresa debe comparar el costo del forward frente al costo de la opción."
        ],
        bloomberg:
          "En Bloomberg puede buscar USDCOP Curncy <GO> para analizar el spot y luego revisar forwards por plazo. También puede usar FXC <GO> para comparar monedas."
      });
      return;
    }

    if (
      texto.includes("petróleo") ||
      texto.includes("petroleo") ||
      texto.includes("combustible") ||
      texto.includes("diésel") ||
      texto.includes("diesel") ||
      texto.includes("gasolina") ||
      texto.includes("aerolínea") ||
      texto.includes("aerolinea")
    ) {
      setRespuesta({
        titulo: "Cobertura para riesgo de combustible o petróleo",
        riesgos: [
          "Riesgo de commodity: si sube el precio del petróleo o del combustible, aumentan los costos operativos.",
          "Riesgo de margen: los futuros pueden exigir garantías o llamados de margen.",
          "Riesgo de liquidez si el volumen a cubrir es muy grande."
        ],
        estrategia:
          "La app recomienda usar futuros sobre petróleo o combustible si la empresa tiene buen flujo de caja y el mercado es líquido. Si la empresa tiene caja limitada, puede usar opciones call para protegerse ante subidas de precio. Otra alternativa es un collar, comprando una call y vendiendo una put para reducir el costo.",
        criterio: [
          "Los futuros son transparentes y líquidos, pero pueden presionar el flujo de caja.",
          "Las opciones protegen sin obligación de ejercer, pero tienen prima.",
          "El collar reduce el costo de la prima.",
          "Si el consumo futuro no es totalmente seguro, conviene cubrir parcialmente.",
          "La decisión depende del flujo de caja, volumen y horizonte de cobertura."
        ],
        bloomberg:
          "En Bloomberg se pueden buscar contratos de petróleo o derivados energéticos, revisar precios históricos, curvas de futuros y volatilidad del mercado."
      });
      return;
    }

    if (
      texto.includes("tasa de interés") ||
      texto.includes("tasas de interés") ||
      texto.includes("intereses") ||
      texto.includes("deuda") ||
      texto.includes("tasa variable") ||
      texto.includes("ibr") ||
      texto.includes("sofr")
    ) {
      setRespuesta({
        titulo: "Cobertura para riesgo de tasa de interés",
        riesgos: [
          "Riesgo de tasa: si la empresa tiene deuda a tasa variable, sus pagos financieros pueden aumentar.",
          "Riesgo de flujo de caja por mayores gastos de intereses.",
          "Riesgo de comprometerse a una tasa fija si después las tasas bajan."
        ],
        estrategia:
          "La app recomienda evaluar un swap de tasa de interés para convertir pagos variables en pagos fijos. Si la empresa quiere limitar el aumento de la tasa, pero mantener beneficio si las tasas bajan, puede usar un cap de tasa de interés.",
        criterio: [
          "El swap da estabilidad y previsibilidad en los pagos.",
          "El cap limita el aumento de la tasa sin eliminar completamente el beneficio si las tasas bajan.",
          "Si la empresa busca certeza total, el swap es más adecuado.",
          "Si busca flexibilidad, el cap puede ser mejor.",
          "La elección depende del tamaño de la deuda, plazo, costo de cobertura y capacidad de pago."
        ],
        bloomberg:
          "En Bloomberg se pueden revisar curvas de tasas, expectativas del mercado, swaps y comportamiento histórico de tasas como IBR, SOFR u otras referencias."
      });
      return;
    }

    if (
      texto.includes("euro") ||
      texto.includes("eur") ||
      texto.includes("europa") ||
      texto.includes("euros")
    ) {
      setRespuesta({
        titulo: "Cobertura para riesgo EUR/COP o EUR/USD",
        riesgos: [
          "Riesgo cambiario: el euro puede subir o bajar frente al peso o frente al dólar.",
          "Si la empresa debe pagar euros, el riesgo es que el euro suba.",
          "Si la empresa recibe euros, el riesgo es que el euro baje."
        ],
        estrategia:
          "La app recomienda usar un forward EUR/COP o EUR/USD para fijar la tasa futura. Si la empresa quiere flexibilidad, puede usar opciones sobre euro. Para empresas pequeñas, se recomienda una cobertura parcial y simple.",
        criterio: [
          "El forward sirve si el pago o ingreso futuro es seguro.",
          "Las opciones sirven si la empresa quiere protegerse y mantener upside.",
          "Si la prima es costosa, puede evaluarse un collar.",
          "La cobertura parcial evita sobrecubrir montos inciertos.",
          "La estrategia debe ajustarse al tamaño de la empresa y acceso bancario."
        ],
        bloomberg:
          "En Bloomberg se puede usar FXC <GO> para comparar monedas y buscar EURCOP o EURUSD para analizar spot y forwards."
      });
      return;
    }

    if (
      texto.includes("opción") ||
      texto.includes("opciones") ||
      texto.includes("collar") ||
      texto.includes("prima") ||
      texto.includes("put") ||
      texto.includes("call")
    ) {
      setRespuesta({
        titulo: "Estrategia con opciones o collar",
        riesgos: [
          "Riesgo de pagar una prima alta por la opción.",
          "Riesgo de limitar ganancias si se usa un collar.",
          "Riesgo de elegir strikes o vencimientos que no coincidan con la exposición real."
        ],
        estrategia:
          "La app recomienda usar opciones cuando la empresa quiere protegerse, pero conservar la posibilidad de beneficiarse si el mercado se mueve a favor. Si la prima es muy alta, se puede usar un collar: comprar una opción de protección y vender otra opción para financiar parte del costo.",
        criterio: [
          "Las opciones dan flexibilidad porque no obligan a ejercer.",
          "El collar reduce el costo de la prima.",
          "La venta de una opción limita parte de la ganancia potencial.",
          "Conviene cuando la empresa quiere protección sin afectar demasiado la caja.",
          "La estrategia debe definirse según plazo, volatilidad y nivel de riesgo aceptado."
        ],
        bloomberg:
          "En Bloomberg se pueden revisar precios de opciones, volatilidad implícita, vencimientos y strikes disponibles para el activo que se quiere cubrir."
      });
      return;
    }

    if (
      texto.includes("monedas") ||
      texto.includes("cruzadas") ||
      texto.includes("fx") ||
      texto.includes("divisas")
    ) {
      setRespuesta({
        titulo: "Búsqueda de matriz de monedas cruzadas en Bloomberg",
        riesgos: [
          "El usuario necesita comparar monedas y tasas de cambio.",
          "Puede existir exposición cambiaria entre diferentes divisas.",
          "La información debe ser clara para tomar decisiones de cobertura."
        ],
        estrategia:
          "Para encontrar la matriz de monedas cruzadas en Bloomberg, la app recomienda abrir Bloomberg Terminal y escribir FXC <GO>. Esta función permite comparar diferentes monedas, revisar cruces cambiarios y analizar variaciones del mercado.",
        criterio: [
          "FXC <GO> sirve cuando el cliente necesita una vista general de monedas.",
          "Para un par específico, se usa el ticker de la moneda, por ejemplo USDCOP Curncy <GO>.",
          "La matriz permite comparar tasas spot y movimientos entre divisas.",
          "Esta información sirve como punto de partida para decidir una cobertura cambiaria."
        ],
        bloomberg:
          "Comando sugerido: FXC <GO>. Para USD/COP: USDCOP Curncy <GO>."
      });
      return;
    }

    if (
      texto.includes("forward") ||
      texto.includes("fwd") ||
      texto.includes("forwards")
    ) {
      setRespuesta({
        titulo: "Búsqueda de forwards en Bloomberg",
        riesgos: [
          "El cliente necesita analizar precios futuros de una moneda o activo.",
          "Puede existir riesgo de tasa de cambio o precio futuro.",
          "Es necesario comparar plazos antes de cerrar una cobertura."
        ],
        estrategia:
          "Para buscar forwards en Bloomberg, la app recomienda identificar primero el par de monedas, por ejemplo USDCOP. Luego se debe escribir USDCOP Curncy <GO> y revisar la información de forwards o curvas por plazo.",
        criterio: [
          "Los forwards sirven para fijar una tasa futura.",
          "Son útiles cuando el monto y la fecha futura son relativamente seguros.",
          "Se deben comparar plazos como 1M, 3M, 6M y 12M.",
          "El cliente debe analizar si prefiere certeza total o flexibilidad."
        ],
        bloomberg:
          "Comando sugerido: USDCOP Curncy <GO>. Luego revisar forwards o curvas por plazo."
      });
      return;
    }

    setRespuesta({
      titulo: "Análisis general de cobertura",
      riesgos: [
        "La app primero identifica el activo expuesto: moneda, commodity, tasa de interés u otro precio de mercado.",
        "Luego identifica el tipo de riesgo: subida, caída o volatilidad del activo.",
        "También revisa flujo de caja, liquidez del mercado, tamaño de empresa y riesgo de contraparte."
      ],
      estrategia:
        "La estrategia depende del tipo de exposición. Si el riesgo es cambiario, pueden usarse forwards, opciones o collars. Si el riesgo es de commodity, pueden usarse futuros, opciones o collars. Si el riesgo es de tasa de interés, pueden usarse swaps o caps.",
      criterio: [
        "Si el cliente quiere certeza total, se recomienda forward o swap.",
        "Si quiere protección con posibilidad de ganar si el mercado mejora, se recomiendan opciones.",
        "Si quiere reducir el costo de la prima, se recomienda un collar.",
        "Si tiene flujo de caja limitado, se evitan instrumentos con altos requerimientos de margen.",
        "Si el volumen futuro no es seguro, se evita cubrir el 100%."
      ],
      bloomberg:
        "La app también puede guiar al usuario en Bloomberg. Para monedas cruzadas se puede usar FXC <GO>. Para USD/COP se puede usar USDCOP Curncy <GO>."
    });
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="heroBadge">Fintech + IA + Derivados</div>
        <h1>HedgeMind Fintech</h1>
        <p>
          Una app que ayuda a empresas a buscar información en Bloomberg y a
          diseñar estrategias de cobertura con criterio financiero.
        </p>
      </header>

      <section className="cards">
        <div className="card">
          <h2>Bloomberg Assistant</h2>
          <p>
            Convierte preguntas en lenguaje natural en comandos y rutas dentro
            de Bloomberg Terminal.
          </p>
        </div>

        <div className="card">
          <h2>Hedge Advisor</h2>
          <p>
            Identifica riesgos financieros y recomienda forwards, futuros,
            opciones, swaps o collars.
          </p>
        </div>

        <div className="card">
          <h2>Criterio financiero</h2>
          <p>
            Decide según flujo de caja, liquidez, tamaño de empresa, costo,
            transparencia y riesgo de contraparte.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Consulta de cliente</h2>
        <p className="intro">
          Escribe una situación empresarial o una pregunta sobre Bloomberg. La
          app identificará riesgos y propondrá una estrategia.
        </p>

        <textarea
          placeholder="Ejemplo: Mi empresa AgroAndes S.A. exporta café, vende 50.000 sacos trimestrales y está expuesta al precio internacional del café y al USD/COP. ¿Cómo podemos cubrirnos?"
          value={pregunta}
          onChange={(event) => setPregunta(event.target.value)}
        />

        <button type="button" onClick={analizarCaso}>
          Analizar caso
        </button>
      </section>

      {respuesta && (
        <section className="section resultado">
          <h2>Respuesta de la app</h2>

          <div className="resultadoHeader">
            <h3>{respuesta.titulo}</h3>
          </div>

          <div className="grid">
            <div className="box">
              <h4>Riesgos identificados</h4>
              <ul>
                {respuesta.riesgos.map((riesgo) => (
                  <li key={riesgo}>{riesgo}</li>
                ))}
              </ul>
            </div>

            <div className="box">
              <h4>Estrategia recomendada</h4>
              <p>{respuesta.estrategia}</p>
            </div>
          </div>

          <div className="box full">
            <h4>Criterio de decisión</h4>
            <ul>
              {respuesta.criterio.map((criterio) => (
                <li key={criterio}>{criterio}</li>
              ))}
            </ul>
          </div>

          <div className="box full bloomberg">
            <h4>Apoyo en Bloomberg</h4>
            <p>{respuesta.bloomberg}</p>
          </div>
        </section>
      )}

      <section className="section">
        <h2>Casos que puedes probar</h2>

        <div className="examples">
          <div>
            <h4>AgroAndes S.A.</h4>
            <p>
              Somos exportadores de café, enviamos 50.000 sacos trimestrales y
              estamos expuestos al café y al USD/COP.
            </p>
          </div>

          <div>
            <h4>Importador</h4>
            <p>
              Importamos maquinaria desde Estados Unidos y debemos pagar dólares
              en 4 meses.
            </p>
          </div>

          <div>
            <h4>Aerolínea</h4>
            <p>
              Nuestro principal costo es el combustible y nos preocupa que suba
              el petróleo.
            </p>
          </div>

          <div>
            <h4>Deuda variable</h4>
            <p>
              Tenemos deuda a tasa variable y queremos protegernos si suben las
              tasas de interés.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <p>
          HedgeMind Fintech — Prototipo académico de IA aplicada a Bloomberg y
          coberturas financieras.
        </p>
      </footer>
    </div>
  );
}

export default App;