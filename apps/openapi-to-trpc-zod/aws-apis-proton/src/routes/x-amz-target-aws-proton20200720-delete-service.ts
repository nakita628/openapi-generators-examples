import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServiceInputSchema, DeleteServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteService: t.procedure
    .input(DeleteServiceInputSchema)
    .output(DeleteServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
