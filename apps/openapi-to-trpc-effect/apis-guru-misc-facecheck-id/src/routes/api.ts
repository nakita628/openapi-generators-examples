import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiDeletePic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_search: Schema.optionalKey(Schema.String),
          id_pic: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrowserJsonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInfo: t.procedure.output(Schema.toStandardSchemaV1(InfoResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchDataSchema))
    .output(Schema.toStandardSchemaV1(BrowserJsonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadPic: t.procedure
    .output(Schema.toStandardSchemaV1(BrowserJsonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
