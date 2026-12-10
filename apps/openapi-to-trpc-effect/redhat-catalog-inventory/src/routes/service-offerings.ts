import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IDSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const serviceOfferingsRouter = t.router({
  getServiceOfferings: t.procedure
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
    .output(Schema.toStandardSchemaV1(ServiceOfferingsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOfferingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdAppliedInventoriesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          service_parameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The provider specific parameters needed to compute list of used service inventories',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          service_parameters: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'JSON object with provisioning parameters' }),
          ),
          provider_control_parameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
            }),
          ),
          service_plan_id: Schema.optionalKey(IDSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceInstances: t.procedure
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
    .output(Schema.toStandardSchemaV1(ServiceInstancesCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceOfferingNodes: t.procedure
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
    .output(Schema.toStandardSchemaV1(ServiceOfferingNodesCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServicePlans: t.procedure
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
    .output(Schema.toStandardSchemaV1(ServicePlansCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
