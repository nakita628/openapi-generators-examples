import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isPrivate: Schema.optionalKey(Schema.Boolean),
          hash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesByIdOrUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fileIdOrUrl: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileId: Schema.String,
          validSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, isPrivate: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
