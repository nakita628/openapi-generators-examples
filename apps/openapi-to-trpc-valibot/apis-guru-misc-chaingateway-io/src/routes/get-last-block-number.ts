import { initTRPC, TRPCError } from '@trpc/server'
import { GetLastBlockNumberSchema } from '../components'

const t = initTRPC.create()

export const getLastBlockNumberRouter = t.router({
  postGetLastBlockNumber: t.procedure.output(GetLastBlockNumberSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
