import { os } from '@orpc/server'
import * as v from 'valibot'
import { LISTENOIREReponseSchema } from '../components'

export const postSetlistenoire = os
  .route({
    method: 'POST',
    path: '/setlistenoire',
    tags: ['setListeNoire'],
    summary: 'Ajoute un numero en liste noire',
    description:
      "Ajoute un numero en liste noire. Une fois ajouté, les requêtes d'envoi de SMS marketing vers ce numéro seront refusées.",
    successDescription: 'Successful response',
  })
  .input(v.object({ keyid: v.string(), setlisteNoire: v.literal('1'), num: v.string() }))
  .output(LISTENOIREReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
