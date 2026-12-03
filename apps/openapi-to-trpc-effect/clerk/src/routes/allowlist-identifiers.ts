import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AllowlistIdentifierSchema, DeletedObjectSchema } from '../components'

const t = initTRPC.create()

export const allowlistIdentifiersRouter = t.router({
  getAllowlistIdentifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AllowlistIdentifierSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistIdentifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            identifier: Schema.String.annotate({
              description:
                'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
            }),
            notify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
              {
                description:
                  'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
              },
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['identifier', 'notify'].includes(key)),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowlistIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllowlistIdentifiersIdentifierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
