import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServiceTemplateInputSchema, UpdateServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
