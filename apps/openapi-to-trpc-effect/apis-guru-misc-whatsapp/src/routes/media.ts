import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UploadMediaResponseSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMedia: t.procedure
    .output(Schema.toStandardSchemaV1(UploadMediaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
