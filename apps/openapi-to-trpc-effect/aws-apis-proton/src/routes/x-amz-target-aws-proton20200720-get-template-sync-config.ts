import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTemplateSyncConfigInputSchema, GetTemplateSyncConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720GetTemplateSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetTemplateSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(GetTemplateSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
