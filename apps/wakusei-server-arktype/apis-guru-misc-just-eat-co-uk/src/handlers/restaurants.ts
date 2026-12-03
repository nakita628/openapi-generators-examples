import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cuisine?': type('string'),
      'restaurantName?': type('string'),
      'brandName?': type('string'),
    }),
  )
  .output(
    type(type(SearchResponseSchema).or(ExternalSearchResponseSchema)).or(SearchWebResponseSchema),
  )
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
    type({
      postcode: type('string'),
      'cuisine?': type('string'),
      'restaurantName?': type('string'),
      'brandName?': type('string'),
    }),
  )
  .output(
    type(type(SearchResponseSchema).or(ExternalSearchResponseSchema)).or(SearchWebResponseSchema),
  )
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
  .input(type({ tenant: type('string'), restaurantId: type('string') }))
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      categoryId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      itemId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
      type({
        tenant: type('string'),
        restaurantId: type('string'),
        itemId: type('string'),
        dealGroupId: type('string'),
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      itemId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      itemId: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      'fromDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'toDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
            ),
        ).or('null'),
      ),
      'offset?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
            ),
        ).or('null'),
      ),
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
  .input(type({ tenant: type('string'), restaurantId: type('string'), id: type('string') }))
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      id: type('string'),
      'decision?': type("'Accepted' | 'Rejected' | 'PartiallyAccepted'").describe(
        'Decision on the claim',
      ),
      'items?': type(type(ItemDecisionSchema).array())
        .or('null')
        .describe('Decisions on the items of a claim'),
      'justification?': JustificationSchema,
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      id: type('string'),
      'comments?': type('string | null').describe(
        'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
      ),
      'reason?': type(
        "'AlreadyRefunded' | 'ItemReplaced' | 'PartialRefundRequired' | 'WasNotMissing' | 'WillRedeliver' | 'OrderWasHot' | 'OrderWasOnTime' | 'OrderWasPacked' | 'FoodWasIntact' | 'AddExtraItem' | 'Other'",
      ).describe('One of the predefined reasons'),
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
  .input(type({ tenant: type('string'), restaurantId: type('string') }))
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
  .input(type({ tenant: type('string'), restaurantId: type('string'), 'bagFee?': FeeSchema }))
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
  .input(type({ tenant: type('string'), restaurantId: type('string') }))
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
  .input(type({ tenant: type('string'), restaurantId: type('string') }))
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
  .input(type({ tenant: type('string'), restaurantId: type('string') }))
  .output(
    type(type(OrderTimeSchema).array())
      .and(type('unknown[] <= 14'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      dayOfWeek: type(
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
      ),
      serviceType: type("'Delivery' | 'Collection'"),
      'lowerBoundMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Order time lower bound value, in minutes.'),
      'upperBoundMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Order time upper bound value, in minutes.'),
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
  .input(type({ tenant: type('string'), restaurantId: type('string') }))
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
    type({
      tenant: type('string'),
      restaurantId: type('string'),
      'serviceTimes?': ServiceTimesDaysSchema.describe(
        'The desired times at which a restaurant is in service',
      ),
    }),
  )
  .output(ServiceTimesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
