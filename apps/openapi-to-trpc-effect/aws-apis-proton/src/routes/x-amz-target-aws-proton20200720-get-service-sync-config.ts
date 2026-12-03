import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceSyncConfigInputSchema, GetServiceSyncConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
