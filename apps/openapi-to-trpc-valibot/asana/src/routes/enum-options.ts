import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnumOptionSchema } from '../components'

const t = initTRPC.create()

export const enumOptionsRouter = t.router({
  putEnumOptionsEnumOptionGid: t.procedure
    .input(
      v.object({
        enum_option_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['color', 'enabled', 'name']))),
        data: v.optional(EnumOptionSchema),
      }),
    )
    .output(v.partial(v.object({ data: EnumOptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
