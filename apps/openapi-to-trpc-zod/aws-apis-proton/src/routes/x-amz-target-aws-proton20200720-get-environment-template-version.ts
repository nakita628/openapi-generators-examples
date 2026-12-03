import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEnvironmentTemplateVersionInputSchema,
  GetEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersion: t.procedure
    .input(GetEnvironmentTemplateVersionInputSchema)
    .output(GetEnvironmentTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
