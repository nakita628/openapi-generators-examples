import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const getFileRouter = t.router({
  postGetFile: t.procedure
    .input(
      v.object({ file_id: v.pipe(v.string(), v.description('File identifier to get info about')) }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: FileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
