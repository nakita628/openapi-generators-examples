import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileFullSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsRouter = t.router({
  getSharedItems: t.procedure
    .input(z.object({ fields: z.array(z.string()).exactOptional() }))
    .output(FileFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
