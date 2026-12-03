import { initTRPC, TRPCError } from '@trpc/server'
import { CreateComponentInputSchema, CreateComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateComponentRouter = t.router({
  postXAmzTargetAwsProton20200720CreateComponent: t.procedure
    .input(CreateComponentInputSchema)
    .output(CreateComponentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
