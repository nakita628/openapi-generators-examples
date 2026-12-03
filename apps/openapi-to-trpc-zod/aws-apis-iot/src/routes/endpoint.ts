import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointRouter = t.router({
  getEndpoint: t.procedure
    .input(
      z.object({
        endpointType: z
          .string()
          .regex(/[\s\S]*/)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(DescribeEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
