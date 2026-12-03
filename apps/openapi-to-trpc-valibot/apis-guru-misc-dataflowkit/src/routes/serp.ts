import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SerprequestSchema } from '../components'

const t = initTRPC.create()

export const serpRouter = t.router({
  postSerp: t.procedure
    .input(SerprequestSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
