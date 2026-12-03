import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const camerasRouter = t.router({
  deleteCamerasCameraName: t.procedure
    .input(v.object({ camera_name: v.string(), delete_exports: v.optional(v.boolean(), false) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
