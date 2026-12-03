import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEnvironmentTemplateInputSchema,
  GetEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironmentTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(GetEnvironmentTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(GetEnvironmentTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
