import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyEndpointAccessRouter = t.router({
  getActionModifyEndpointAccess: t.procedure
    .input(
      z.object({
        EndpointName: z.string().max(2147483647),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('ModifyEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEndpointAccess: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyEndpointAccess'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
