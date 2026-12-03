import { os } from '@orpc/server'
import * as z from 'zod'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

export const getCredentialsProgrammaticEnvironmentId = os
  .route({
    method: 'GET',
    path: '/credentials/programmatic#environmentId',
    description: 'Request programmatic credentials to use with FinSpace SDK.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      durationInMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(60).max(720),
        )
        .exactOptional(),
      environmentId: z.string().min(1).max(26),
    }),
  )
  .output(GetProgrammaticAccessCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
