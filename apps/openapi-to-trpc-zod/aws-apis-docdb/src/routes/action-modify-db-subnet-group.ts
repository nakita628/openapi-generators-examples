import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBSubnetGroupRouter = t.router({
  getActionModifyDBSubnetGroup: t.procedure
    .input(
      z.object({
        DBSubnetGroupName: z.string(),
        DBSubnetGroupDescription: z.string().exactOptional(),
        SubnetIds: z.array(z.intersection(StringSchema, z.any())),
        Action: z.literal('ModifyDBSubnetGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSubnetGroup: t.procedure
    .input(z.object({ Action: z.literal('ModifyDBSubnetGroup'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
