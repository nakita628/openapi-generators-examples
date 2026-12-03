import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBSubnetGroupRouter = t.router({
  getActionModifyDBSubnetGroup: t.procedure
    .input(
      v.object({
        DBSubnetGroupName: v.string(),
        DBSubnetGroupDescription: v.optional(v.string()),
        SubnetIds: v.array(v.intersect([StringSchema, v.any()])),
        Action: v.literal('ModifyDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSubnetGroup: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBSubnetGroup'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
