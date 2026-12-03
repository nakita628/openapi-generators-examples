import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HostReputationResponseSchema } from '../components'

const t = initTRPC.create()

export const hostReputationRouter = t.router({
  getHostReputation: t.procedure
    .input(
      z.object({
        host: z.string(),
        'list-rating': z.int32().default(3).exactOptional(),
        zones: z.string().exactOptional(),
      }),
    )
    .output(HostReputationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
