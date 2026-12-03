import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceTemplateInputSchema, CreateServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceTemplate: t.procedure
    .input(CreateServiceTemplateInputSchema)
    .output(CreateServiceTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
