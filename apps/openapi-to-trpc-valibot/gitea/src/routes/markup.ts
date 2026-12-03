import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MarkupOptionSchema } from '../components'

const t = initTRPC.create()

export const markupRouter = t.router({
  postMarkup: t.procedure
    .input(MarkupOptionSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
