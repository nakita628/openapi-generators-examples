import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceTemplateInputSchema, GetServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceTemplate: t.procedure
    .input(GetServiceTemplateInputSchema)
    .output(GetServiceTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
