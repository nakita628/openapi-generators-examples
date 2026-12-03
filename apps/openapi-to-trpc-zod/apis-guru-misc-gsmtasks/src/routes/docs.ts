import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSchema: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'yaml']).exactOptional(),
        lang: z
          .enum(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv'])
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
