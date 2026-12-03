import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdvancedStatsOpensSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClientsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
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
                  metrics: Schema.optionalKey(AdvancedStatsOpensSchema),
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
  getClientsClientTypeStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_type: Schema.Literals(['phone', 'tablet', 'webmail', 'desktop']),
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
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
                  metrics: Schema.optionalKey(AdvancedStatsOpensSchema),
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
