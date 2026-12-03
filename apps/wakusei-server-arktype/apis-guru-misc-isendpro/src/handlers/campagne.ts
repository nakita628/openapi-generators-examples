import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCampagne = os
  .route({
    method: 'GET',
    path: '/campagne',
    tags: ['campagne'],
    summary: 'Retourne les SMS envoyés sur une période donnée',
    description:
      "Retourne les SMS envoyés sur une période donnée en fonction d'une date de début et d'une date de fin. \n\nLes dates sont au format YYYY-MM-DD hh:mm. \n\nLe fichier rapport de campagne est sous la forme d'un fichier zip + contenant un fichier csv contenant le détail des envois.\n",
    successDescription: 'Successful response',
  })
  .input(
    type({
      keyid: type('string'),
      rapportCampagne: type("'1'"),
      date_deb: type('string'),
      date_fin: type('string'),
    }),
  )
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
