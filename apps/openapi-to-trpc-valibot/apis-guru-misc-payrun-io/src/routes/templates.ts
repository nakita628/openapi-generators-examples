import { initTRPC, TRPCError } from '@trpc/server'
import { LinkCollectionSchema } from '../components'

const t = initTRPC.create()

export const TemplatesRouter = t.router({
  getTemplates: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
