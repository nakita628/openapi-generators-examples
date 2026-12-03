import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnumOptionSchema } from '../components'

const t = initTRPC.create()

export const enumOptionsRouter = t.router({
  putEnumOptionsEnumOptionGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enum_option_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(Schema.Literals(['color', 'enabled', 'name'])),
          ),
          data: Schema.optionalKey(EnumOptionSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
