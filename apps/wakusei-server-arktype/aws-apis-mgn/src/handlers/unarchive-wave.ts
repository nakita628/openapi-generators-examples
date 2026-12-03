import { os } from '@orpc/server'
import { type } from 'arktype'
import { WaveSchema } from '../components'

export const postUnarchiveWave = os
  .route({
    method: 'POST',
    path: '/UnarchiveWave',
    description: 'Unarchive wave.',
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
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
