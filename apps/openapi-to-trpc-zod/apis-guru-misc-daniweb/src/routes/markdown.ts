import { initTRPC, TRPCError } from '@trpc/server'
import { EndpointGetMarkdownEmoticonsSchema, EndpointPostMarkdownSchema } from '../components'

const t = initTRPC.create()

export const markdownRouter = t.router({
  postMarkdown: t.procedure.output(EndpointPostMarkdownSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMarkdownEmoticons: t.procedure.output(EndpointGetMarkdownEmoticonsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
