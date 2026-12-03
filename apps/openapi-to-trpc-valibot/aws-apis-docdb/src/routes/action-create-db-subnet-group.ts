import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBSubnetGroupRouter = t.router({
  getActionCreateDBSubnetGroup: t.procedure
    .input(
      v.object({
        DBSubnetGroupName: v.string(),
        DBSubnetGroupDescription: v.string(),
        SubnetIds: v.array(v.intersect([StringSchema, v.any()])),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBSubnetGroup: t.procedure
    .input(v.object({ Action: v.literal('CreateDBSubnetGroup'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
