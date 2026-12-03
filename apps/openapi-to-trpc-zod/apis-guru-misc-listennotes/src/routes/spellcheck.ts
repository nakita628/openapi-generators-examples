import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpellCheckResponseSchema } from '../components'

const t = initTRPC.create()

export const spellcheckRouter = t.router({
  getSpellcheck: t.procedure
    .input(z.object({ q: z.string().meta({ examples: ['evergrand stok'] }) }))
    .output(SpellCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
