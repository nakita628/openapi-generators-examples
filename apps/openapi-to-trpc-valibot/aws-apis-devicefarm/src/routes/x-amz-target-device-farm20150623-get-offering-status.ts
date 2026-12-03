import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetOfferingStatusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetOfferingStatusRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetOfferingStatus: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(GetOfferingStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
