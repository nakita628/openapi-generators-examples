import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const checkSpellingRouter = t.router({
  postCheckSpelling: t.procedure
    .input(
      z.object({
        lang_code: z
          .string()
          .meta({ examples: ['ru'] })
          .exactOptional(),
        text: z
          .string()
          .meta({ examples: ['Добрый вее!'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
