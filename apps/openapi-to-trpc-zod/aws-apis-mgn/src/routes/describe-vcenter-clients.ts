import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeVcenterClientsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeVcenterClientsRouter = t.router({
  getDescribeVcenterClients: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z.string().min(0).max(2048).exactOptional(),
      }),
    )
    .output(DescribeVcenterClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
