import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTemplateSyncStatusInputSchema, GetTemplateSyncStatusOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetTemplateSyncStatusRouter = t.router({
  postXAmzTargetAwsProton20200720GetTemplateSyncStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetTemplateSyncStatusInputSchema))
    .output(Schema.toStandardSchemaV1(GetTemplateSyncStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
