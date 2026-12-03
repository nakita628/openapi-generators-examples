import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTunnelsResponseSchema, ThingNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingListTunnelsRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingListTunnels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          thingName: v.intersect([
            ThingNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the IoT thing associated with the destination device.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListTunnelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
