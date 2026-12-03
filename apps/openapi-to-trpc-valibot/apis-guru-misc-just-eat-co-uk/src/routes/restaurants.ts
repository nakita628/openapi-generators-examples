import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        latitude: v.number(),
        longitude: v.number(),
        cuisine: v.optional(v.string()),
        restaurantName: v.optional(v.string()),
        brandName: v.optional(v.string()),
      }),
    )
    .output(v.union([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsBypostcodePostcode: t.procedure
    .input(
      v.object({
        postcode: v.string(),
        cuisine: v.optional(v.string()),
        restaurantName: v.optional(v.string()),
        brandName: v.optional(v.string()),
      }),
    )
    .output(v.union([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsDriverEta: t.procedure
    .input(RestaurantETAsSchema)
    .output(IgnoredRestaurantIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogue: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(MenuBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueAvailabilities: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedAvailabilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategories: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        categoryId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedCategoryItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItems: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedMenuItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedMenuDealGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations:
    t.procedure
      .input(
        v.object({
          tenant: v.string(),
          restaurantId: v.string(),
          itemId: v.string(),
          dealGroupId: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          after: v.optional(v.string()),
        }),
      )
      .output(PagedDealItemVariationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedMenuModifierGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedVariationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaims: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        fromDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        toDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
          ),
          20,
        ),
        offset: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      }),
    )
    .output(ClaimsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaimsId: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string(), id: v.string() }))
    .output(OrderClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        id: v.string(),
        decision: v.optional(
          v.pipe(
            v.picklist(['Accepted', 'Rejected', 'PartiallyAccepted']),
            v.description('Decision on the claim'),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.nullable(v.array(ItemDecisionSchema)),
            v.description('Decisions on the items of a claim'),
          ),
        ),
        justification: v.optional(
          v.pipe(JustificationSchema, v.description('Reasons why of the decision for the claim')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        id: v.string(),
        comments: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('One of the predefined reasons'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdFees: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(RestaurantFeesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdFees: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        bagFee: v.optional(
          v.pipe(
            FeeSchema,
            v.description('A fee applied for bags used for delivery and collection orders'),
          ),
        ),
      }),
    )
    .output(RestaurantFeesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string(), body: MenuSchema }))
    .output(MenuIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdOrdertimes: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(
      v.pipe(
        v.array(OrderTimeSchema),
        v.maxLength(14),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        dayOfWeek: v.picklist([
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ]),
        serviceType: v.picklist(['Delivery', 'Collection']),
        lowerBoundMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Order time lower bound value, in minutes.'),
          ),
        ),
        upperBoundMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Order time upper bound value, in minutes.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(ServiceTimesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        serviceTimes: v.optional(
          v.pipe(
            ServiceTimesDaysSchema,
            v.description('The desired times at which a restaurant is in service'),
          ),
        ),
      }),
    )
    .output(ServiceTimesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
