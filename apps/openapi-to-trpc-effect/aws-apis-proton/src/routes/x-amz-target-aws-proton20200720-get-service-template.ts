import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceTemplateInputSchema, GetServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
