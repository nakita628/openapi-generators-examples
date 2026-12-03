import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetClusterCredentialsRouter = t.router({
  getActionGetClusterCredentials: t.procedure
    .input(
      z.object({
        DbUser: z.string().max(2147483647),
        DbName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        DurationSeconds: z.int().exactOptional(),
        AutoCreate: z.boolean().exactOptional(),
        DbGroups: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('GetClusterCredentials'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetClusterCredentials: t.procedure
    .input(
      z.object({ Action: z.literal('GetClusterCredentials'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
