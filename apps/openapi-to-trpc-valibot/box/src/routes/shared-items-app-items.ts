import { initTRPC, TRPCError } from '@trpc/server'
import { AppItemSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsAppItemsRouter = t.router({
  getSharedItemsAppItems: t.procedure.output(AppItemSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
