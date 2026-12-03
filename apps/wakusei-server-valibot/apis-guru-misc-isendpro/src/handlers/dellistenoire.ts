import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ keyid: v.string(), delListeNoire: v.literal('1'), num: v.string() }))
  .output(LISTENOIREReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
