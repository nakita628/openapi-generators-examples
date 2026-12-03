import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MarkdownOptionSchema } from '../components'

const t = initTRPC.create()

export const markdownRouter = t.router({
  postMarkdown: t.procedure
    .input(MarkdownOptionSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarkdownRaw: t.procedure.output(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
