import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTunnelsResponseSchema, ThingNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingListTunnelsRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingListTunnels: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        thingName: z
          .intersection(
            ThingNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the IoT thing associated with the destination device.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTunnelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
