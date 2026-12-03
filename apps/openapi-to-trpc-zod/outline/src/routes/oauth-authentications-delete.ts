import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthAuthenticationsDeleteRouter = t.router({
  postOauthAuthenticationsDelete: t.procedure
    .input(z.object({ oauthClientId: z.uuid(), scope: z.array(z.string()).exactOptional() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
