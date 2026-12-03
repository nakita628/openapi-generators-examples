import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OptionConfigurationSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyOptionGroupRouter = t.router({
  getActionModifyOptionGroup: t.procedure
    .input(
      z.object({
        OptionGroupName: z.string(),
        OptionsToInclude: z
          .array(z.intersection(OptionConfigurationSchema, z.any()))
          .exactOptional(),
        OptionsToRemove: z.array(StringSchema).exactOptional(),
        ApplyImmediately: z.boolean().exactOptional(),
        Action: z.literal('ModifyOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyOptionGroup: t.procedure
    .input(z.object({ Action: z.literal('ModifyOptionGroup'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
