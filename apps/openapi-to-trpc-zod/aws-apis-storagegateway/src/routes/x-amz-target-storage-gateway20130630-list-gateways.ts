import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGatewaysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListGatewaysRouter = t.router({
  postXAmzTargetStorageGateway20130630ListGateways: t.procedure
    .input(z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }))
    .output(ListGatewaysOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
