import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        latitude: z.number(),
        longitude: z.number(),
        cuisine: z.string().exactOptional(),
        restaurantName: z.string().exactOptional(),
        brandName: z.string().exactOptional(),
      }),
    )
    .output(z.xor([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsBypostcodePostcode: t.procedure
    .input(
      z.object({
        postcode: z.string(),
        cuisine: z.string().exactOptional(),
        restaurantName: z.string().exactOptional(),
        brandName: z.string().exactOptional(),
      }),
    )
    .output(z.xor([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]))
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
    .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
    .output(MenuBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueAvailabilities: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedAvailabilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategories: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        categoryId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedCategoryItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItems: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedMenuItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        itemId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedMenuDealGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations:
    t.procedure
      .input(
        z.object({
          tenant: z.string(),
          restaurantId: z.string(),
          itemId: z.string(),
          dealGroupId: z.string(),
          limit: z.int32(),
          after: z.string().exactOptional(),
        }),
      )
      .output(PagedDealItemVariationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        itemId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedMenuModifierGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        itemId: z.string(),
        limit: z.int32(),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedVariationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaims: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        fromDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        limit: z.int32().min(1).max(100).nullable().default(20).exactOptional(),
        offset: z.int32().min(0).nullable().exactOptional(),
      }),
    )
    .output(ClaimsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaimsId: t.procedure
    .input(z.object({ tenant: z.string(), restaurantId: z.string(), id: z.string() }))
    .output(OrderClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        id: z.string(),
        decision: z
          .enum(['Accepted', 'Rejected', 'PartiallyAccepted'])
          .meta({ description: 'Decision on the claim' })
          .exactOptional(),
        items: z
          .array(ItemDecisionSchema)
          .nullable()
          .meta({ description: 'Decisions on the items of a claim' })
          .exactOptional(),
        justification: JustificationSchema.meta({
          description: 'Reasons why of the decision for the claim',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        id: z.string(),
        comments: z
          .string()
          .nullable()
          .meta({
            description:
              'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
          })
          .exactOptional(),
        reason: z
          .enum([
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
          ])
          .meta({ description: 'One of the predefined reasons' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdFees: t.procedure
    .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
    .output(RestaurantFeesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdFees: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        bagFee: FeeSchema.meta({
          description: 'A fee applied for bags used for delivery and collection orders',
        }).exactOptional(),
      }),
    )
    .output(RestaurantFeesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(z.object({ tenant: z.string(), restaurantId: z.string(), body: MenuSchema }))
    .output(MenuIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdOrdertimes: t.procedure
    .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
    .output(
      z
        .array(OrderTimeSchema)
        .max(14)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        dayOfWeek: z.enum([
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ]),
        serviceType: z.enum(['Delivery', 'Collection']),
        lowerBoundMinutes: z
          .int32()
          .meta({ description: 'Order time lower bound value, in minutes.' })
          .exactOptional(),
        upperBoundMinutes: z
          .int32()
          .meta({ description: 'Order time upper bound value, in minutes.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
    .output(ServiceTimesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        serviceTimes: ServiceTimesDaysSchema.meta({
          description: 'The desired times at which a restaurant is in service',
        }).exactOptional(),
      }),
    )
    .output(ServiceTimesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
