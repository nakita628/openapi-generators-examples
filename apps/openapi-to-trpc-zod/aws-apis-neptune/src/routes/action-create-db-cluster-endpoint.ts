import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterEndpointRouter = t.router({
  getActionCreateDBClusterEndpoint: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        DBClusterEndpointIdentifier: z.string(),
        EndpointType: z.string(),
        StaticMembers: z.array(StringSchema).exactOptional(),
        ExcludedMembers: z.array(StringSchema).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateDBClusterEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterEndpoint: t.procedure
    .input(
      z.object({ Action: z.literal('CreateDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
