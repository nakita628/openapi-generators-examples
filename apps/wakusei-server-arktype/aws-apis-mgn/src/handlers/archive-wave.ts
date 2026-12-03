import { os } from '@orpc/server'
import { type } from 'arktype'
import { WaveSchema } from '../components'

export const postArchiveWave = os
  .route({
    method: 'POST',
    path: '/ArchiveWave',
    description: 'Archive wave.',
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
