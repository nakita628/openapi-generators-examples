import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      waveID: v.pipe(
        v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
        v.description('Wave ID.'),
      ),
    }),
  )
  .output(DeleteWaveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
