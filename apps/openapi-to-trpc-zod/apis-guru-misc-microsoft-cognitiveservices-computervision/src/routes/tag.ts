import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResultSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  postTag: t.procedure
    .input(
      z.object({
        language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .output(TagResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
