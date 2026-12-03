import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOfferingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferings: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListOfferingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
