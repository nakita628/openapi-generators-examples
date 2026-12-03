import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteServiceTemplateVersionInputSchema,
  DeleteServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteServiceTemplateVersion: t.procedure
    .input(DeleteServiceTemplateVersionInputSchema)
    .output(DeleteServiceTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
