import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServiceTemplateInputSchema, DeleteServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteServiceTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
