import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGroundStationsResponseSchema } from '../components'

const t = initTRPC.create()

export const groundstationRouter = t.router({
  getGroundstation: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(0).max(100).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(ListGroundStationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
