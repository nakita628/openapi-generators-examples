import { initTRPC, TRPCError } from '@trpc/server'
import { ListTokensRequestSchema, ListTokensResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListTokensRouter = t.router({
  postXAmzTargetAWSLicenseManagerListTokens: t.procedure
    .input(ListTokensRequestSchema)
    .output(ListTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
