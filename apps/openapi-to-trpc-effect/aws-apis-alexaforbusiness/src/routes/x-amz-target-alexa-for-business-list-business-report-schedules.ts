import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListBusinessReportSchedulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListBusinessReportSchedulesRouter = t.router({
  postXAmzTargetAlexaForBusinessListBusinessReportSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBusinessReportSchedulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
