import { os } from '@orpc/server'
import { type } from 'arktype'
import { DealersResponseSchema } from '../components'

export const getDealersCar = os
  .route({
    method: 'GET',
    path: '/dealers/car',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    type({
      'api_key?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?': type(
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      ),
      'dealer_type?': type("'franchise' | 'independent'"),
      'city?': type('string'),
      'state?': type('string'),
      'listing_count_range?': type('string'),
      'inventory_url?': type('string'),
      'zip?': type('string'),
      'sort_by?': type('string'),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': type('string'),
      'range_facets?': type('string'),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersCarUk = os
  .route({
    method: 'GET',
    path: '/dealers/car/uk',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    type({
      'api_key?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?': type(
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      ),
      'dealer_type?': type("'franchise' | 'independent'"),
      'city?': type('string'),
      'county?': type('string'),
      'listing_count_range?': type('string'),
      'inventory_url?': type('string'),
      'postal_code?': type('string'),
      'sort_by?': type('string'),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': type('string'),
      'range_facets?': type('string'),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersHeavyEquipment = os
  .route({
    method: 'GET',
    path: '/dealers/heavy-equipment',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    type({
      'api_key?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?': type(
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      ),
      'dealer_type?': type("'franchise' | 'independent'"),
      'city?': type('string'),
      'state?': type('string'),
      'listing_count_range?': type('string'),
      'inventory_url?': type('string'),
      'zip?': type('string'),
      'sort_by?': type('string'),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': type('string'),
      'range_facets?': type('string'),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersMotorcycle = os
  .route({
    method: 'GET',
    path: '/dealers/motorcycle',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    type({
      'api_key?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?': type(
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      ),
      'dealer_type?': type("'franchise' | 'independent'"),
      'city?': type('string'),
      'state?': type('string'),
      'listing_count_range?': type('string'),
      'inventory_url?': type('string'),
      'zip?': type('string'),
      'sort_by?': type('string'),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': type('string'),
      'range_facets?': type('string'),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersRv = os
  .route({
    method: 'GET',
    path: '/dealers/rv',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    type({
      'api_key?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?': type(
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      ),
      'dealer_type?': type("'franchise' | 'independent'"),
      'city?': type('string'),
      'state?': type('string'),
      'listing_count_range?': type('string'),
      'inventory_url?': type('string'),
      'zip?': type('string'),
      'sort_by?': type('string'),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': type('string'),
      'range_facets?': type('string'),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
