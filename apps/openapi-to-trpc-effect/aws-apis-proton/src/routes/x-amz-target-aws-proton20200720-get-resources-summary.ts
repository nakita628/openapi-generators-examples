import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourcesSummaryInputSchema, GetResourcesSummaryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetResourcesSummaryRouter = t.router({
  postXAmzTargetAwsProton20200720GetResourcesSummary: t.procedure
    .input(Schema.toStandardSchemaV1(GetResourcesSummaryInputSchema))
    .output(Schema.toStandardSchemaV1(GetResourcesSummaryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
