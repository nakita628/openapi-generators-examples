import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAuthorizeEndpointAccessRouter = t.router({
  getActionAuthorizeEndpointAccess: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647),
        VpcIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('AuthorizeEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeEndpointAccess: t.procedure
    .input(
      z.object({ Action: z.literal('AuthorizeEndpointAccess'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
