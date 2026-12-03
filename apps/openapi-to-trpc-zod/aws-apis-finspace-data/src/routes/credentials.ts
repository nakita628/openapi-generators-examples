import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsProgrammaticEnvironmentId: t.procedure
    .input(
      z.object({
        durationInMinutes: z.int().min(60).max(720).exactOptional(),
        environmentId: z.string().min(1).max(26),
      }),
    )
    .output(GetProgrammaticAccessCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
