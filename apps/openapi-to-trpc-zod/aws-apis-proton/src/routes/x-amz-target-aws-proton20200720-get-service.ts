import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceInputSchema, GetServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceRouter = t.router({
  postXAmzTargetAwsProton20200720GetService: t.procedure
    .input(GetServiceInputSchema)
    .output(GetServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
