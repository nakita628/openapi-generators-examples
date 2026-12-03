import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointRouter = t.router({
  getEndpoint: t.procedure
    .input(
      z.object({
        thingArn: z.string().min(20).max(2048).exactOptional(),
        certificateArn: z.string().min(20).max(2048).exactOptional(),
      }),
    )
    .output(GetEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
