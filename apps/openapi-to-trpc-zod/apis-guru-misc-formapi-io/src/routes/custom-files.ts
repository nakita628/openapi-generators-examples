import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const customFilesRouter = t.router({
  postCustomFiles: t.procedure
    .input(
      z
        .strictObject({ cache_id: z.string().min(1) })
        .meta({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
    )
    .output(
      z.object({
        custom_file: z.strictObject({ id: z.string(), url: z.string() }),
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
