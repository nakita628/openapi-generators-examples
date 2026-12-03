import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListGatewaysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListGatewaysRouter = t.router({
  postXAmzTargetStorageGateway20130630ListGateways: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), Marker: v.string() })))
    .output(ListGatewaysOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
