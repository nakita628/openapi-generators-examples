import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteEndpointAccessRouter = t.router({
  getActionDeleteEndpointAccess: t.procedure
    .input(
      z.object({
        EndpointName: z.string().max(2147483647),
        Action: z.literal('DeleteEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEndpointAccess: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteEndpointAccess'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
