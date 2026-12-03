import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CriticSchema } from '../components'

const t = initTRPC.create()

export const criticsRouter = t.router({
  getCriticsResourceTypeJson: t.procedure
    .input(z.object({ 'resource-type': z.string() }))
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(CriticSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
