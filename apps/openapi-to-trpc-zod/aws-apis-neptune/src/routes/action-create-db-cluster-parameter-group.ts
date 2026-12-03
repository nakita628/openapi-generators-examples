import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterParameterGroupRouter = t.router({
  getActionCreateDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        DBParameterGroupFamily: z.string(),
        Description: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
