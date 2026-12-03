import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GatewayARNSchema, ListFileSystemAssociationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListFileSystemAssociationsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListFileSystemAssociations: t.procedure
    .input(
      v.partial(v.object({ Limit: v.string(), Marker: v.string(), GatewayARN: GatewayARNSchema })),
    )
    .output(ListFileSystemAssociationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
