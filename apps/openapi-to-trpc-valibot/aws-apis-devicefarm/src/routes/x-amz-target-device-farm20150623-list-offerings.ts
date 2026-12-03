import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOfferingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferings: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(ListOfferingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
