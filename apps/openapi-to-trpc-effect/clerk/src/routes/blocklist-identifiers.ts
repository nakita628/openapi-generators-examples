import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  DeletedObjectSchema,
} from '../components'

const t = initTRPC.create()

export const blocklistIdentifiersRouter = t.router({
  getBlocklistIdentifiers: t.procedure
    .output(Schema.toStandardSchemaV1(BlocklistIdentifiersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlocklistIdentifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            identifier: Schema.String.annotate({
              description:
                'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['identifier'].includes(key)),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlocklistIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistIdentifiersIdentifierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
