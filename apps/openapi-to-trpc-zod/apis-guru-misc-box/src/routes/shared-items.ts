import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsRouter = t.router({
  getSharedItems: t.procedure
    .input(z.object({ fields: z.array(z.string()).exactOptional() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
