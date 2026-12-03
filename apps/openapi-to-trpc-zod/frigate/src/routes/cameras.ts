import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const camerasRouter = t.router({
  deleteCamerasCameraName: t.procedure
    .input(
      z.object({
        camera_name: z.string(),
        delete_exports: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
