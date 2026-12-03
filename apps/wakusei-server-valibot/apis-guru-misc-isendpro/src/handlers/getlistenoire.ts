import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetlistenoire = os
  .route({
    method: 'POST',
    path: '/getlistenoire',
    tags: ['getListeNoire'],
    summary: 'Retourne le liste noire',
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    successDescription: 'Successful response',
  })
  .input(v.object({ keyid: v.string(), getListeNoire: v.literal('1') }))
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
