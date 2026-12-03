import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileFullSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsRouter = t.router({
  getSharedItems: t.procedure
    .input(v.partial(v.object({ fields: v.array(v.string()) })))
    .output(FileFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
