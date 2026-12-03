import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageMetadataSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure.output(v.array(ImageMetadataSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImages: t.procedure.output(ImageMetadataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ImageMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
