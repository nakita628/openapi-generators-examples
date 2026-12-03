import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpellCheckResponseSchema } from '../components'

const t = initTRPC.create()

export const spellcheckRouter = t.router({
  getSpellcheck: t.procedure
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrand stok'] })) }))
    .output(SpellCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
