import { initTRPC, TRPCError } from '@trpc/server'
import { GetComponentInputSchema, GetComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetComponentRouter = t.router({
  postXAmzTargetAwsProton20200720GetComponent: t.procedure
    .input(GetComponentInputSchema)
    .output(GetComponentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
