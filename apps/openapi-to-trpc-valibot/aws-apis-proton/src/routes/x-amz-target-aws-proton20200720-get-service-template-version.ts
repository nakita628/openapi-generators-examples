import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetServiceTemplateVersionInputSchema,
  GetServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceTemplateVersion: t.procedure
    .input(GetServiceTemplateVersionInputSchema)
    .output(GetServiceTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
