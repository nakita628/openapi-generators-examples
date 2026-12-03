import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

export const getCredentialsProgrammaticEnvironmentId = os
  .route({
    method: 'GET',
    path: '/credentials/programmatic#environmentId',
    description: 'Request programmatic credentials to use with FinSpace SDK.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      durationInMinutes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 60, maximum: 720 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(60),
          v.maxValue(720),
        ),
      ),
      environmentId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
    }),
  )
  .output(GetProgrammaticAccessCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
