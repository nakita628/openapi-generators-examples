import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MarkdownOptionSchema } from '../components'

const t = initTRPC.create()

export const markdownRouter = t.router({
  postMarkdown: t.procedure
    .input(Schema.toStandardSchemaV1(MarkdownOptionSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarkdownRaw: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
