import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointRouter = t.router({
  getEndpoint: t.procedure
    .input(
      v.partial(
        v.object({
          thingArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          certificateArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        }),
      ),
    )
    .output(GetEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
