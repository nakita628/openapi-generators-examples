import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEnvironmentTemplateInputSchema,
  DeleteEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEnvironmentTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteEnvironmentTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
