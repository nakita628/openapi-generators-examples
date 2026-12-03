import { os } from '@orpc/server'
import { ComptageReponseSchema, ComptageRequestSchema } from '../components'

export const postComptage = os
  .route({
    method: 'POST',
    path: '/comptage',
    tags: ['comptage'],
    summary: 'Compter le nombre de caractère ',
    description: 'Compte le nombre de SMS necessaire à un envoi',
    successDescription: 'Reponse OK',
  })
  .input(ComptageRequestSchema)
  .output(ComptageReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
