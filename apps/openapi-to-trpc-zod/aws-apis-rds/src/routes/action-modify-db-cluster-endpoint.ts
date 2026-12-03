import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterEndpointRouter = t.router({
  getActionModifyDBClusterEndpoint: t.procedure
    .input(
      z.object({
        DBClusterEndpointIdentifier: z.string(),
        EndpointType: z.string().exactOptional(),
        StaticMembers: z.array(StringSchema).exactOptional(),
        ExcludedMembers: z.array(StringSchema).exactOptional(),
        Action: z.literal('ModifyDBClusterEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterEndpoint: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
