import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateServiceSyncConfigInputSchema,
  UpdateServiceSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
