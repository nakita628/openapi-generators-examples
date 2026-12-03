import { os } from '@orpc/server'
import { type } from 'arktype'
import { MdsSchema } from '../components'

export const getMdsCar = os
  .route({
    method: 'GET',
    path: '/mds/car',
    tags: ['Cars Market API'],
    summary: 'Market Days Supply',
    description: 'Get the basic information on specifications for a car identified by a valid VIN',
    successDescription: 'Provides Market Days supply for year make model or trim combination',
  })
  .input(
    type({
      'api_key?': type('string'),
      'vin?': type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'zip?': type('string'),
      'msa_code?': type('string'),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'country?': type("'US' | 'CA' | 'us' | 'ca'"),
      'state?': type('string'),
      'city?': type('string'),
      'ymmt?': type('string'),
      'car_type?': type("'new' | 'used' | 'certified'"),
      'lease_term?': type('string'),
      'lease_down_payment?': type('string'),
      'lease_emp?': type('string'),
      'finance_loan_term?': type('string'),
      'finance_loan_apr?': type('string'),
      'finance_emp?': type('string'),
      'finance_down_payment?': type('string'),
      'finance_down_payment_per?': type('string'),
      'carfax_1_owner?': type("'true' | 'false'"),
      'carfax_clean_title?': type("'true' | 'false'"),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'dealer_id?': type('string'),
      'source?': type('string'),
      'body_type?': type('string'),
      'body_subtype?': type('string'),
      'vehicle_type?': type('string'),
      'cylinders?': type('string'),
      'transmission?': type('string'),
      'doors?': type('string'),
      'drivetrain?': type('string'),
      'exterior_color?': type('string'),
      'interior_color?': type('string'),
      'base_exterior_color?': type('string'),
      'base_interior_color?': type('string'),
      'engine?': type('string'),
      'engine_size?': type('string'),
      'engine_aspiration?': type('string'),
      'engine_block?': type('string'),
      'highway_mpg_range?': type('string'),
      'city_mpg_range?': type('string'),
      'miles_range?': type('string'),
      'price_range?': type('string'),
      'msrp_range?': type('string'),
      'dom_range?': type('string'),
      'dealership_group_name?': type('string'),
      'dom_active_range?': type('string'),
      'dom_180_range?': type('string'),
      'fuel_type?': type('string'),
      'dealer_type?': type("'franchise' | 'independent'"),
      'engine_size_range?': type('string'),
    }),
  )
  .output(MdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
