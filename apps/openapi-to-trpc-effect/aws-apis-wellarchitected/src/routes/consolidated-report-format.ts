import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConsolidatedReportOutputSchema } from '../components'

const t = initTRPC.create()

export const consolidatedReportFormatRouter = t.router({
  getConsolidatedReportFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Format: Schema.Literals(['PDF', 'JSON']),
          IncludeSharedResources: Schema.optionalKey(Schema.Boolean),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token to use to retrieve the next set of results.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(15),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConsolidatedReportOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
