import { os } from '@orpc/server'
import { type } from 'arktype'
import { LISTENOIREReponseSchema } from '../components'

export const postDellistenoire = os
  .route({
    method: 'POST',
    path: '/dellistenoire',
    tags: ['delListeNoire'],
    summary: 'Ajoute un numero en liste noire',
    description: 'Supprime un numero en liste noire',
    successDescription: 'Successful response',
  })
  .input(type({ keyid: type('string'), delListeNoire: type("'1'"), num: type('string') }))
  .output(LISTENOIREReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
