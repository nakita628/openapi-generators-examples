import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetOfferingStatusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetOfferingStatusRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetOfferingStatus: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(GetOfferingStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
