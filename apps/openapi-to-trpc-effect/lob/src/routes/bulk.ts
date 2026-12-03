import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IntlVerificationsPayloadSchema,
  IntlVerificationsSchema,
  MultipleComponentsSchema,
  UsVerificationsSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  postBulkUsVerifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case: Schema.Literals(['upper', 'proper']).pipe(
            Schema.withDecodingDefault(Effect.succeed('upper')),
          ),
          addresses: Schema.Array(MultipleComponentsSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(20),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsVerificationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIntlVerifications: t.procedure
    .input(Schema.toStandardSchemaV1(IntlVerificationsPayloadSchema))
    .output(Schema.toStandardSchemaV1(IntlVerificationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
