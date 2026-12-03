import { os } from '@orpc/server'
import * as v from 'valibot'
import { WaveSchema } from '../components'

export const postUpdateWave = os
  .route({
    method: 'POST',
    path: '/UpdateWave',
    description: 'Update wave.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
          v.description('Wave description.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Wave name.'),
        ),
      ),
      waveID: v.pipe(
        v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
        v.description('Wave ID.'),
      ),
    }),
  )
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
