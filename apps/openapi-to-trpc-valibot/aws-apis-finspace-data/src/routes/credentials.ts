import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsProgrammaticEnvironmentId: t.procedure
    .input(
      v.object({
        durationInMinutes: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(720)),
        ),
        environmentId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      }),
    )
    .output(GetProgrammaticAccessCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
