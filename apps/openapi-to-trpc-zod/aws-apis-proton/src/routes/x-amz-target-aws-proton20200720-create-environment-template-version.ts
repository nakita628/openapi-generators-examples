import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEnvironmentTemplateVersionInputSchema,
  CreateEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersion: t.procedure
    .input(CreateEnvironmentTemplateVersionInputSchema)
    .output(CreateEnvironmentTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
