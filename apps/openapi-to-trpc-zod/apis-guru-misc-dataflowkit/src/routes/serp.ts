import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SerprequestSchema } from '../components'

const t = initTRPC.create()

export const serpRouter = t.router({
  postSerp: t.procedure
    .input(SerprequestSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
