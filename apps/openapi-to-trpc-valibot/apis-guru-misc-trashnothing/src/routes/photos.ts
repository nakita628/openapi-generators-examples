import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoResultSchema } from '../components'

const t = initTRPC.create()

export const photosRouter = t.router({
  postPhotos: t.procedure.output(PhotoResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPhotosMultiple: t.procedure
    .input(v.object({ photo_ids: v.string(), device_pixel_ratio: v.optional(v.number(), 1) }))
    .output(v.array(PhotoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhotosPhotoId: t.procedure.input(v.object({ photo_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPhotosPhotoIdRotate: t.procedure
    .input(
      v.object({
        photo_id: v.string(),
        degrees: v.pipe(v.number(), v.integer()),
        device_pixel_ratio: v.optional(v.number(), 1),
      }),
    )
    .output(PhotoResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
