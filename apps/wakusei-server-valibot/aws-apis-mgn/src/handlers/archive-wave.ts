import { os } from '@orpc/server'
import * as v from 'valibot'
import { WaveSchema } from '../components'

export const postArchiveWave = os
  .route({
    method: 'POST',
    path: '/ArchiveWave',
    description: 'Archive wave.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      waveID: v.pipe(
        v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
        v.description('Wave ID.'),
      ),
    }),
  )
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
