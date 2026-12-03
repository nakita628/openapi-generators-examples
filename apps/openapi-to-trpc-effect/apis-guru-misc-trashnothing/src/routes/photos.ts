import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PhotoResultSchema } from '../components'

const t = initTRPC.create()

export const photosRouter = t.router({
  postPhotos: t.procedure.output(Schema.toStandardSchemaV1(PhotoResultSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPhotosMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          photo_ids: Schema.String,
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PhotoResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhotosPhotoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ photo_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhotosPhotoIdRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          photo_id: Schema.String,
          degrees: Schema.Number.check(Schema.isInt()),
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhotoResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
