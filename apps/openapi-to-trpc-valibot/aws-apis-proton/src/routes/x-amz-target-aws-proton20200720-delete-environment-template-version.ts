import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEnvironmentTemplateVersionInputSchema,
  DeleteEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersion: t.procedure
    .input(DeleteEnvironmentTemplateVersionInputSchema)
    .output(DeleteEnvironmentTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
