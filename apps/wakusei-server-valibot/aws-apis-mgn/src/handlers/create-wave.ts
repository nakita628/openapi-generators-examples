import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagValueSchema, WaveSchema } from '../components'

export const postCreateWave = os
  .route({
    method: 'POST',
    path: '/CreateWave',
    description: 'Create wave.',
    successStatus: 201,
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
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('Wave name.'),
      ),
      tags: v.optional(v.pipe(v.record(v.string(), TagValueSchema), v.description('Wave tags.'))),
    }),
  )
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
