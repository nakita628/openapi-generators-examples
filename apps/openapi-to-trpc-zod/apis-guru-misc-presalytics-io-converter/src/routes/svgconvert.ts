import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const svgconvertRouter = t.router({
  postSvgconvert: t.procedure
    .output(
      z.object({ blob_name: z.string().exactOptional(), blob_url: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
