document.addEventListener("DOMContentLoaded", function () {
  const checkboxes = document.querySelectorAll("input[type='checkbox']");
  const mensaje = document.getElementById("mensaje");

  function actualizarMensaje() {
    const seleccionadas = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.id);
    let msg = "";

    if (seleccionadas.length === 0) {
      msg = "Venga, decide qué quieres.";
    } else if (seleccionadas.length === 1) {
      const unico = seleccionadas[0];
      switch (unico) {
        case "rapido":
          msg = "Muy bien, quieres algo rápido. Intuyo que también quieres que te salga barato, ¿no? Corrígeme si me equivoco.";
          break;
        case "barato":
          msg = "De momento sólo veo que hay poco presupuesto. A ver qué quieres hacer con eso.";
          break;
        case "calidad":
          msg = "Perfecto. Te importa la calidad del producto que compras, eso dice mucho de ti. ¿Cómo vamos de presupuesto y tiempo?";
          break;
      }
    } else if (seleccionadas.length === 2) {
      const combo = seleccionadas.sort().join("-");
      switch (combo) {
        case "barato-calidad":
          msg = "Veamos: quieres un producto de primera pero hay poca 'cash'. A ver qué podemos hacer. De momento busca asiento cómodo porque esto va para largo.";
          break;
        case "barato-rapido":
          msg = "Algo barato y rápido... técnicamente es posible, como todo, pero si te salta la junta de culata luego no vengas reclamando.";
          break;
        case "calidad-rapido":
          msg = "Has elegido algo rápido y de calidad. Vale, yo preparo café pero tú prepara pasta gansa porque esto no te va a salir barato.";
          break;
      }
    } else {
      msg = ""; // Nunca debería pasar porque limitamos a 2
    }

    mensaje.textContent = msg;
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      const checked = Array.from(checkboxes).filter(c => c.checked);

      if (checked.length > 2) {
        // Desactiva uno de los otros dos al azar
        const otros = checked.filter(c => c !== cb);
        const alAzar = Math.floor(Math.random() * otros.length);
        otros[alAzar].checked = false;
      }

      actualizarMensaje();
    });
  });
});
