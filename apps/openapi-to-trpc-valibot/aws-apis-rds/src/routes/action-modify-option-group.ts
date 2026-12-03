import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OptionConfigurationSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyOptionGroupRouter = t.router({
  getActionModifyOptionGroup: t.procedure
    .input(
      v.object({
        OptionGroupName: v.string(),
        OptionsToInclude: v.optional(v.array(v.intersect([OptionConfigurationSchema, v.any()]))),
        OptionsToRemove: v.optional(v.array(StringSchema)),
        ApplyImmediately: v.optional(v.boolean()),
        Action: v.literal('ModifyOptionGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyOptionGroup: t.procedure
    .input(v.object({ Action: v.literal('ModifyOptionGroup'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
