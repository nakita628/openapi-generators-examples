import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSummarySchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSummarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          healthcheck: Schema.String,
          pod: Schema.String,
          format: Schema.Literal('text'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String, pod: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
