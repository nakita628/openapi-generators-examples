import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const customFilesRouter = t.router({
  postCustomFiles: t.procedure
    .input(
      v.pipe(
        v.strictObject({ cache_id: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.metadata({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
      ),
    )
    .output(
      v.object({
        custom_file: v.strictObject({ id: v.string(), url: v.string() }),
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
