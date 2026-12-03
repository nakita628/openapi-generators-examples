import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceTemplateInputSchema, UpdateServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceTemplate: t.procedure
    .input(UpdateServiceTemplateInputSchema)
    .output(UpdateServiceTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
