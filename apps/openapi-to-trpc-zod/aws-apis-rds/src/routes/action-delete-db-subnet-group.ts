import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBSubnetGroupRouter = t.router({
  getActionDeleteDBSubnetGroup: t.procedure
    .input(
      z.object({
        DBSubnetGroupName: z.string(),
        Action: z.literal('DeleteDBSubnetGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSubnetGroup: t.procedure
    .input(z.object({ Action: z.literal('DeleteDBSubnetGroup'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
