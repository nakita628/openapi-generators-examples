import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServiceTemplateInputSchema, CreateServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
