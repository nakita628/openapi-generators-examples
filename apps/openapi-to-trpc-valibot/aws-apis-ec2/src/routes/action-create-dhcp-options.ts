import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewDhcpConfigurationSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDhcpOptionsRouter = t.router({
  getActionCreateDhcpOptions: t.procedure
    .input(
      v.object({
        DhcpConfiguration: v.array(v.intersect([NewDhcpConfigurationSchema, v.any()])),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateDhcpOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDhcpOptions: t.procedure
    .input(v.object({ Action: v.literal('CreateDhcpOptions'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
