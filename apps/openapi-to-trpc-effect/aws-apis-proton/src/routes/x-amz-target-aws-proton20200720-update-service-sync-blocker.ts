import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateServiceSyncBlockerInputSchema,
  UpdateServiceSyncBlockerOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceSyncBlockerRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceSyncBlocker: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceSyncBlockerInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceSyncBlockerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
