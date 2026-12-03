import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalFolderPaths: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Array(Schema.Array(Schema.String))).annotate({
          description: 'Map of folder type name to list of path entries',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalLogs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInternalLogsRaw: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                m: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
                t: Schema.optionalKey(Schema.Number.annotate({ description: 'Timestamp' })),
              }),
            ),
          ),
          size: Schema.optionalKey(
            Schema.Struct({
              cols: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInternalLogsSubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.annotate({ description: 'WebSocket client ID' }),
          enabled: Schema.Boolean.annotate({
            description: 'Enable or disable log streaming for this client',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
