import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  postIndexPhpAppsFederatedfilesharingCreateFederatedShare: t.procedure
    .input(
      z.object({
        shareWith: z.string().meta({ description: 'Username to share with' }),
        token: z.string().meta({ description: 'Token of the share' }),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the share' })
          .exactOptional(),
      }),
    )
    .output(z.object({ remoteUrl: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
