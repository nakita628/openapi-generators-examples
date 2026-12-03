import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBSubnetGroupRouter = t.router({
  getActionDeleteDBSubnetGroup: t.procedure
    .input(
      v.object({
        DBSubnetGroupName: v.string(),
        Action: v.literal('DeleteDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSubnetGroup: t.procedure
    .input(v.object({ Action: v.literal('DeleteDBSubnetGroup'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
