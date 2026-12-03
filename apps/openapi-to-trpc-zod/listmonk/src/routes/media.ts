import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaFileObjectSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .output(z.object({ data: z.array(MediaFileObjectSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedia: t.procedure
    .output(z.object({ data: MediaFileObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: MediaFileObjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
