import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const serviceInventoriesRouter = t.router({
  getServiceInventories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceInventoriesCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceInventorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          body: Schema.Array(TagSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdUntag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          body: Schema.Array(TagSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
