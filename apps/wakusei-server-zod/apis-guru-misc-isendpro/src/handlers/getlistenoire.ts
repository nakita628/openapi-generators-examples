import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetlistenoire = os
  .route({
    method: 'POST',
    path: '/getlistenoire',
    tags: ['getListeNoire'],
    summary: 'Retourne le liste noire',
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    successDescription: 'Successful response',
  })
  .input(z.object({ keyid: z.string(), getListeNoire: z.literal('1') }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
