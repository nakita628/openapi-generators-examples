import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetNetworkTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const networkTokensRouter = t.router({
  getNetworkTokensNetworkTokenId: t.procedure
    .input(v.object({ networkTokenId: v.string() }))
    .output(GetNetworkTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkTokensNetworkTokenId: t.procedure
    .input(
      v.object({
        networkTokenId: v.string(),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'suspended', 'closed']),
            v.description(
              'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
