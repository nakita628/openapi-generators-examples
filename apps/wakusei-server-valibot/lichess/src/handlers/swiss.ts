import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSwissIdTrf = os
  .route({
    method: 'GET',
    path: '/swiss/{id}.trf',
    tags: ['Tournaments (Swiss)'],
    summary: 'Export TRF of a Swiss tournament',
    description:
      'Download a tournament in the Tournament Report File format, the FIDE standard.\nDocumentation: <https://www.fide.com/FIDE/handbook/C04Annex2_TRF16.pdf>\nExample: <https://lichess.org/swiss/j8rtJ5GL.trf>\n',
    successDescription: 'The TRF representation of a Swiss tournament.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
