import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartReportCreationInputSchema, StartReportCreationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation: t.procedure
    .input(Schema.toStandardSchemaV1(StartReportCreationInputSchema))
    .output(Schema.toStandardSchemaV1(StartReportCreationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
