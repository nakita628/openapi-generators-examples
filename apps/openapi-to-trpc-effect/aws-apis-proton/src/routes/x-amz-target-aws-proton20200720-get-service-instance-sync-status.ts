import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetServiceInstanceSyncStatusInputSchema,
  GetServiceInstanceSyncStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceInstanceSyncStatusRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceInstanceSyncStatusInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceInstanceSyncStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
