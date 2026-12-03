import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  postIndexPhpAppsFederatedfilesharingCreateFederatedShare: t.procedure
    .input(
      v.object({
        shareWith: v.pipe(v.string(), v.description('Username to share with')),
        token: v.pipe(v.string(), v.description('Token of the share')),
        password: v.pipe(v.optional(v.string(), ''), v.description('Password of the share')),
      }),
    )
    .output(v.object({ remoteUrl: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
