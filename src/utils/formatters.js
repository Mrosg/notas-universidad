export const formatoNumero = (numero) => numero.toString().replace('.', ',');

export const formatoFecha = (fechaISO) => {
  const [año, mes, dia] = fechaISO.split('-');
  return `${dia}/${mes}/${año}`;
};
