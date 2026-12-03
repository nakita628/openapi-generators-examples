import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoResultSchema } from '../components'

const t = initTRPC.create()

export const photosRouter = t.router({
  postPhotos: t.procedure.output(PhotoResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPhotosMultiple: t.procedure
    .input(
      z.object({
        photo_ids: z.string(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
      }),
    )
    .output(z.array(PhotoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhotosPhotoId: t.procedure.input(z.object({ photo_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPhotosPhotoIdRotate: t.procedure
    .input(
      z.object({
        photo_id: z.string(),
        degrees: z.int(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
      }),
    )
    .output(PhotoResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
