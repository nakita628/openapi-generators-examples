import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GatewayARNSchema, ListVolumesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumes: t.procedure
    .input(
      v.partial(v.object({ Limit: v.string(), Marker: v.string(), GatewayARN: GatewayARNSchema })),
    )
    .output(ListVolumesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
