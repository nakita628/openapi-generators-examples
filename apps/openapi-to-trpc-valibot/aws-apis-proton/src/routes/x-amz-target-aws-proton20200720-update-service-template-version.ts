import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateServiceTemplateVersionInputSchema,
  UpdateServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceTemplateVersion: t.procedure
    .input(UpdateServiceTemplateVersionInputSchema)
    .output(UpdateServiceTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
