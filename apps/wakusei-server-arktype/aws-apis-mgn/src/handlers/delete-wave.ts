import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteWaveResponseSchema } from '../components'

export const postDeleteWave = os
  .route({
    method: 'POST',
    path: '/DeleteWave',
    description: 'Delete wave.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    }),
  )
  .output(DeleteWaveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
