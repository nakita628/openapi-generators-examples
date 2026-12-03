import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema, LogSchema, LogsSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          transitionExecutionId: Schema.optionalKey(Schema.String),
          transitionId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          workflowExecutionId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogs: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogsLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String, body: EmptySchema })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
