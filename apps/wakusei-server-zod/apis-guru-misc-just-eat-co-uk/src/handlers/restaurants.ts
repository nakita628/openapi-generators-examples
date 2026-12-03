import { os } from '@orpc/server'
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

export const getRestaurantsBylatlong = os
  .route({
    method: 'GET',
    path: '/restaurants/bylatlong',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get restaurants by location',
    description: 'Provides details of all restaurants that deliver to the specified location',
  })
  .input(
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      cuisine: z.string().exactOptional(),
      restaurantName: z.string().exactOptional(),
      brandName: z.string().exactOptional(),
    }),
  )
  .output(z.xor([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsBypostcodePostcode = os
  .route({
    method: 'GET',
    path: '/restaurants/bypostcode/{postcode}',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get restaurants by postcode',
    description: 'Provides details of restaurants that deliver to the specified postcode',
  })
  .input(
    z.object({
      postcode: z.string(),
      cuisine: z.string().exactOptional(),
      restaurantName: z.string().exactOptional(),
      brandName: z.string().exactOptional(),
    }),
  )
  .output(z.xor([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestaurantsDriverEta = os
  .route({
    method: 'PUT',
    path: '/restaurants/driver/eta',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Set ETA for pickup',
    description:
      'Set the average amount of time it will take a driver to collect a new order from a restaurant.',
    successStatus: 202,
    successDescription: 'Update will take effect shortly',
  })
  .input(RestaurantETAsSchema)
  .output(IgnoredRestaurantIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogue = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get product catalogue',
    description: "Get details of the restaurant's product catalogue",
    successDescription: 'Request succeeded.',
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
  .output(MenuBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueAvailabilities = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/availabilities',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all availabilities',
    description: "Get all availabilities on the restaurant's menu",
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedAvailabilitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueCategories = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/categories',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all categories',
    description: "Get all categories on the restaurant's menu",
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/categories/{categoryId}/items',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all category item IDs',
    description: 'Get all item IDs which are assigned to the specified category',
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      categoryId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedCategoryItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueItems = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/items',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all menu items',
    description: "Get all menu items on the restaurant's menu",
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedMenuItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/dealgroups',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all menu item deal groups',
    description: 'Get all deal groups for the menu item with the provided ID',
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      itemId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedMenuDealGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations =
  os
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/dealgroups/{dealGroupId}/dealitemvariations',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all deal item variations for a deal group',
      description:
        'Get all deal item variations for the deal group with the specified ID, in the menu item with the specified ID',
      successDescription: 'Request succeeded.',
    })
    .input(
      z.object({
        tenant: z.string(),
        restaurantId: z.string(),
        itemId: z.string(),
        dealGroupId: z.string(),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z.string().exactOptional(),
      }),
    )
    .output(PagedDealItemVariationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/modifiergroups',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all menu item modifier groups',
    description: 'Get all modifier groups for the menu item with the provided ID',
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      itemId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedMenuModifierGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/variations',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get all menu item variations',
    description: 'Get all variations for the menu item with the provided ID',
    successDescription: 'Request succeeded.',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      itemId: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z.string().exactOptional(),
    }),
  )
  .output(PagedVariationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCustomerclaims = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/customerclaims',
    tags: ['Restaurant Claims', 'publicly-accessible'],
    summary: 'Get claims',
    description: 'Provides claims for a given restaurant with optional filtering',
    successDescription: 'Request succeeded',
  })
  .input(
    z.object({
      tenant: z.string(),
      restaurantId: z.string(),
      fromDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      toDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32().min(1).max(100),
            )
            .nullable()
            .default(20),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32().min(0),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(ClaimsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdCustomerclaimsId = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}',
    tags: ['Restaurant Claims', 'publicly-accessible'],
    summary: 'Get order claim',
    description: 'Get information about a order claim',
    successDescription: 'Request succeeded',
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string(), id: z.string() }))
  .output(OrderClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse = os
  .route({
    method: 'POST',
    path: '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse',
    tags: ['Restaurant Claims', 'publicly-accessible'],
    summary: 'Submit a restaurant response for the claim',
    description:
      'Submit a restaurant response for the claim, where the restaurant can tell us if they accept or reject the claim',
    successStatus: 201,
    successDescription: 'Request succeeded. Your response to the claim has been submitted',
  })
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
      justification: JustificationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification = os
  .route({
    method: 'PUT',
    path: '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse/justification',
    tags: ['Restaurant Claims', 'publicly-accessible'],
    summary: 'Add reason and comments to the response',
    description: 'Add reason and optional comments in case of rejection of order claim',
    successStatus: 204,
    successDescription: 'Request succeeded. Justification was successfully submitted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdFees = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/fees',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get Restaurant Fees',
    description: 'Get the fees currently applied to a restaurant in a particular tenant',
    successDescription: 'Success',
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
  .output(RestaurantFeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestaurantsTenantRestaurantIdFees = os
  .route({
    method: 'PUT',
    path: '/restaurants/{tenant}/{restaurantId}/fees',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Create or Update Restaurant Fees',
    description: 'Creates or Updates the fees for a restaurant in a particular tenant',
    successDescription: 'Success',
  })
  .input(
    z.object({ tenant: z.string(), restaurantId: z.string(), bagFee: FeeSchema.exactOptional() }),
  )
  .output(RestaurantFeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdMenu = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/menu',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: "Get the latest version of the restaurant's full menu",
    description:
      'The endpoint will return a 301 redirect containing a URL that will grant access to the Menu file. The URL will only be available for a short period of time. The Menu file will be a single document containing the information that Just Eat has and uses to display the Menu on our customer clients. This will include a collection of items, a collection of Categories and a collection of Availabilities for when the items are available. Partners will be able to retrieve the Menu for any Restaurants that they currently manage.',
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestaurantsTenantRestaurantIdMenu = os
  .route({
    method: 'PUT',
    path: '/restaurants/{tenant}/{restaurantId}/menu',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Create or update a menu',
    description:
      'This will begin an asynchronous process that will lead to that menu becoming live on the Just Eat platform',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
  .output(MenuIngestionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdOrdertimes = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/ordertimes',
    tags: ['publicly-accessible', 'Restaurant OrderTimes'],
    summary: "Get the restaurant's delivery and collection lead times",
    description: 'Get list of the delivery and collection lead times supplied by the restaurant',
    successDescription: 'Success',
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
  .output(
    z
      .array(OrderTimeSchema)
      .max(14)
      .refine((val) => new Set(val).size === val.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType = os
  .route({
    method: 'PUT',
    path: '/restaurants/{tenant}/{restaurantId}/ordertimes/{dayOfWeek}/{serviceType}',
    tags: ['publicly-accessible', 'Restaurant OrderTimes'],
    summary: "Update the restaurant's delivery and collection lead times",
    description: "Update the restaurant's delivery and collection lead times",
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestaurantsTenantRestaurantIdServicetimes = os
  .route({
    method: 'GET',
    path: '/restaurants/{tenant}/{restaurantId}/servicetimes',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Get service times',
    description:
      'Gets the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
    successDescription: "The restaurant's service times",
  })
  .input(z.object({ tenant: z.string(), restaurantId: z.string() }))
  .output(ServiceTimesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRestaurantsTenantRestaurantIdServicetimes = os
  .route({
    method: 'PUT',
    path: '/restaurants/{tenant}/{restaurantId}/servicetimes',
    tags: ['Restaurants', 'publicly-accessible'],
    summary: 'Create or update service times',
    description:
      'Creates or updates the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
    successDescription: 'The new service times',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
