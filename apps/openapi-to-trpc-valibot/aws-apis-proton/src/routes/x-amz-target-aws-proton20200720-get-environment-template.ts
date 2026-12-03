import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEnvironmentTemplateInputSchema,
  GetEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironmentTemplate: t.procedure
    .input(GetEnvironmentTemplateInputSchema)
    .output(GetEnvironmentTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
