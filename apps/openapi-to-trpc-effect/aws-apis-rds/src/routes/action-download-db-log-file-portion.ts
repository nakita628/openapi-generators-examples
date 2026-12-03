import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDownloadDBLogFilePortionRouter = t.router({
  getActionDownloadDBLogFilePortion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          LogFileName: Schema.String,
          Marker: Schema.optionalKey(Schema.String),
          NumberOfLines: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('DownloadDBLogFilePortion'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDownloadDBLogFilePortion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NumberOfLines: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DownloadDBLogFilePortion'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
