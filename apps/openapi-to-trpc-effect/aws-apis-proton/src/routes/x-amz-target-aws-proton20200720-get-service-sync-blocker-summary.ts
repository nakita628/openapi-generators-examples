import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetServiceSyncBlockerSummaryInputSchema,
  GetServiceSyncBlockerSummaryOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummary: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceSyncBlockerSummaryInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceSyncBlockerSummaryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
