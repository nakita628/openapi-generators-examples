import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceInstanceInputSchema, CreateServiceInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceInstanceRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceInstance: t.procedure
    .input(CreateServiceInstanceInputSchema)
    .output(CreateServiceInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
