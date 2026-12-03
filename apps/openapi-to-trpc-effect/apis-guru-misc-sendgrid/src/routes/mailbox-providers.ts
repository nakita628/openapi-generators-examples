import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdvancedStatsMailboxProviderSchema } from '../components'

const t = initTRPC.create()

export const mailboxProvidersRouter = t.router({
  getMailboxProvidersStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailbox_providers: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            date: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The date that the statistics were gathered.',
              }),
            ),
            stats: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  metrics: Schema.optionalKey(AdvancedStatsMailboxProviderSchema),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The name of the specific segmentation.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The type of segmentation.' }),
                  ),
                }),
              ).annotate({ description: 'The list of statistics.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
