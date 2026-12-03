import { initTRPC, TRPCError } from '@trpc/server'
import { NewTopicSchema } from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminTopics: t.procedure.input(NewTopicSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
