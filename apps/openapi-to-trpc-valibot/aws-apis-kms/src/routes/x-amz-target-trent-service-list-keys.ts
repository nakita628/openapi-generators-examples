import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListKeysRouter = t.router({
  postXAmzTargetTrentServiceListKeys: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), Marker: v.string() })))
    .output(ListKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
