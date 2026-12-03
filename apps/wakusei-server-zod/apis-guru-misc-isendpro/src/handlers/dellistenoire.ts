import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ keyid: z.string(), delListeNoire: z.literal('1'), num: z.string() }))
  .output(LISTENOIREReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
