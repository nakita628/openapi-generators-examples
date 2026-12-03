import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListKeysRouter = t.router({
  postXAmzTargetTrentServiceListKeys: t.procedure
    .input(z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }))
    .output(ListKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
