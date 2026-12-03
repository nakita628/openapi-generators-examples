import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetNetworkTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const networkTokensRouter = t.router({
  getNetworkTokensNetworkTokenId: t.procedure
    .input(z.object({ networkTokenId: z.string() }))
    .output(GetNetworkTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkTokensNetworkTokenId: t.procedure
    .input(
      z.object({
        networkTokenId: z.string(),
        status: z
          .enum(['active', 'suspended', 'closed'])
          .meta({
            description:
              'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
