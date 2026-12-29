const core = require('@actions/core'); // chargement du module core du toolkit

try 
{
  const firstname = core.getInput('firstname'); // récupération de la valeur du paramètre
  console.log(`Hello ${firstname}!`);        // écrit un message dans la console
} 
catch (error) 
{
  core.setFailed(error.message);       // indique au runner que le traitement a échoué et lui transmet les détails du problème
}
