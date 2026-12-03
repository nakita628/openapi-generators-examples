import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EndpointGetMarkdownEmoticonsSchema, EndpointPostMarkdownSchema } from '../components'

const t = initTRPC.create()

export const markdownRouter = t.router({
  postMarkdown: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPostMarkdownSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarkdownEmoticons: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointGetMarkdownEmoticonsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
