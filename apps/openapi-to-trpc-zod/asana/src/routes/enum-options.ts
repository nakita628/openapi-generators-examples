import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnumOptionSchema } from '../components'

const t = initTRPC.create()

export const enumOptionsRouter = t.router({
  putEnumOptionsEnumOptionGid: t.procedure
    .input(
      z.object({
        enum_option_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.enum(['color', 'enabled', 'name'])).exactOptional(),
        data: EnumOptionSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
