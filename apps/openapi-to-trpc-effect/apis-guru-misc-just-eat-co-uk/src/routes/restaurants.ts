import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ClaimsResponseSchema,
  ExternalSearchResponseSchema,
  FeeSchema,
  IgnoredRestaurantIdsSchema,
  ItemDecisionSchema,
  JustificationSchema,
  MenuBaseSchema,
  MenuIngestionResponseSchema,
  MenuSchema,
  OrderClaimSchema,
  OrderTimeSchema,
  PagedAvailabilitiesResponseSchema,
  PagedCategoriesResponseSchema,
  PagedCategoryItemsResponseSchema,
  PagedDealItemVariationResponseSchema,
  PagedMenuDealGroupsResponseSchema,
  PagedMenuItemsResponseSchema,
  PagedMenuModifierGroupsResponseSchema,
  PagedVariationsResponseSchema,
  RestaurantETAsSchema,
  RestaurantFeesSchema,
  SearchResponseSchema,
  SearchWebResponseSchema,
  ServiceTimesDaysSchema,
  ServiceTimesSchema,
} from '../components'

const t = initTRPC.create()

export const restaurantsRouter = t.router({
  getRestaurantsBylatlong: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number,
          longitude: Schema.Number,
          cuisine: Schema.optionalKey(Schema.String),
          restaurantName: Schema.optionalKey(Schema.String),
          brandName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsBypostcodePostcode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postcode: Schema.String,
          cuisine: Schema.optionalKey(Schema.String),
          restaurantName: Schema.optionalKey(Schema.String),
          brandName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsDriverEta: t.procedure
    .input(Schema.toStandardSchemaV1(RestaurantETAsSchema))
    .output(Schema.toStandardSchemaV1(IgnoredRestaurantIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MenuBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueAvailabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedAvailabilitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          categoryId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedCategoryItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedMenuItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedMenuDealGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            tenant: Schema.String,
            restaurantId: Schema.String,
            itemId: Schema.String,
            dealGroupId: Schema.String,
            limit: Schema.Number.check(Schema.isInt32()),
            after: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PagedDealItemVariationResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedMenuModifierGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedVariationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          limit: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaimsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          id: Schema.String,
          decision: Schema.optionalKey(
            Schema.Literals(['Accepted', 'Rejected', 'PartiallyAccepted']).annotate({
              description: 'Decision on the claim',
            }),
          ),
          items: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemDecisionSchema)).annotate({
              description: 'Decisions on the items of a claim',
            }),
          ),
          justification: Schema.optionalKey(
            JustificationSchema.annotate({
              description: 'Reasons why of the decision for the claim',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          id: Schema.String,
          comments: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Literals([
              'AlreadyRefunded',
              'ItemReplaced',
              'PartialRefundRequired',
              'WasNotMissing',
              'WillRedeliver',
              'OrderWasHot',
              'OrderWasOnTime',
              'OrderWasPacked',
              'FoodWasIntact',
              'AddExtraItem',
              'Other',
            ]).annotate({ description: 'One of the predefined reasons' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdFees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestaurantFeesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdFees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          bagFee: Schema.optionalKey(
            FeeSchema.annotate({
              description: 'A fee applied for bags used for delivery and collection orders',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestaurantFeesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String, body: MenuSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MenuIngestionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdOrdertimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(OrderTimeSchema).check(Schema.isMaxLength(14), Schema.isUnique()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          dayOfWeek: Schema.Literals([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ]),
          serviceType: Schema.Literals(['Delivery', 'Collection']),
          lowerBoundMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Order time lower bound value, in minutes.',
            }),
          ),
          upperBoundMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Order time upper bound value, in minutes.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceTimesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          serviceTimes: Schema.optionalKey(
            ServiceTimesDaysSchema.annotate({
              description: 'The desired times at which a restaurant is in service',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceTimesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
