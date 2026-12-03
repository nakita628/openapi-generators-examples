import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const checkSpellingRouter = t.router({
  postCheckSpelling: t.procedure
    .input(
      v.partial(
        v.object({
          lang_code: v.pipe(v.string(), v.metadata({ examples: ['ru'] })),
          text: v.pipe(v.string(), v.metadata({ examples: ['Добрый вее!'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
