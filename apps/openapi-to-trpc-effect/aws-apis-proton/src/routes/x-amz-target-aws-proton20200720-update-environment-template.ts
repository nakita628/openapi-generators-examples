import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEnvironmentTemplateInputSchema,
  UpdateEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEnvironmentTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEnvironmentTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
