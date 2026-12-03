import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedConfigurationSerializerV2ListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
