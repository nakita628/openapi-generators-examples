import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .input(
      z.object({ 'ids[]': z.array(z.uuid()).refine((val) => new Set(val).size === val.length) }),
    )
    .output(
      z.object({ data: z.array(ImageSchema).exactOptional(), links: LinksSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: ImageSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
