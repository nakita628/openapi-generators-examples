import { initTRPC, TRPCError } from '@trpc/server'
import { FetchrequestSchema } from '../components'

const t = initTRPC.create()

export const fetchRouter = t.router({
  postFetch: t.procedure.input(FetchrequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
