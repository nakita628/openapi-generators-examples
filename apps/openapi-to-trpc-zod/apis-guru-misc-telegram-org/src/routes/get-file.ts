import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const getFileRouter = t.router({
  postGetFile: t.procedure
    .input(
      z.object({ file_id: z.string().meta({ description: 'File identifier to get info about' }) }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: FileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
