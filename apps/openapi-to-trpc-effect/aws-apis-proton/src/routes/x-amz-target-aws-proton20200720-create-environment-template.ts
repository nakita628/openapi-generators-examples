import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEnvironmentTemplateInputSchema,
  CreateEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEnvironmentTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
