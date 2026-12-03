import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Url2pdfrequestSchema, Url2screenshotrequestSchema } from '../components'

const t = initTRPC.create()

export const convertRouter = t.router({
  postConvertUrlPdf: t.procedure
    .input(Schema.toStandardSchemaV1(Url2pdfrequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConvertUrlScreenshot: t.procedure
    .input(Schema.toStandardSchemaV1(Url2screenshotrequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
