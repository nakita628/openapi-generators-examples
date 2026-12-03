import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageMetadataSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageMetadataSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImages: t.procedure.output(Schema.toStandardSchemaV1(ImageMetadataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImageMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
