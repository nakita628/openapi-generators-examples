import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetlistenoire = os
  .route({
    method: 'POST',
    path: '/getlistenoire',
    tags: ['getListeNoire'],
    summary: 'Retourne le liste noire',
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    successDescription: 'Successful response',
  })
  .input(type({ keyid: type('string'), getListeNoire: type("'1'") }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
