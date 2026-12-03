import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const generateThumbnailRouter = t.router({
  postGenerateThumbnail: t.procedure
    .input(
      z.object({
        width: z.int32().min(1).max(1024),
        height: z.int32().min(1).max(1024),
        smartCropping: z.boolean().default(false).exactOptional(),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
