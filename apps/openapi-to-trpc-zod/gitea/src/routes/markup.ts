import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MarkupOptionSchema } from '../components'

const t = initTRPC.create()

export const markupRouter = t.router({
  postMarkup: t.procedure
    .input(MarkupOptionSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
