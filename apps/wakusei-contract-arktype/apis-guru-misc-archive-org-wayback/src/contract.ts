import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { AvailabilityResultsSchema } from './components'

export const contract = {
  getWaybackV1Available: oc
    .route({
      method: 'GET',
      path: '/wayback/v1/available',
      successDescription: 'Nominal Availability results',
    })
    .input(
      type({
        url: type('string'),
        'timestamp?': type('string'),
        'callback?': type('string'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'closest?': type("'either' | 'before' | 'after'"),
        'status_code?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              200,
              201,
              202,
              203,
              204,
              205,
              206,
              300,
              301,
              302,
              303,
              304,
              305,
              306,
              307,
              308,
              400,
              401,
              402,
              403,
              404,
              405,
              406,
              407,
              408,
              409,
              410,
              411,
              412,
              413,
              414,
              415,
              416,
              417,
              418,
              421,
              426,
              428,
              429,
              431,
              500,
              501,
              502,
              503,
              504,
              505,
              506,
              507,
              511,
            ),
          ),
        'tag?': type('string'),
      }),
    )
    .output(AvailabilityResultsSchema),
  postWaybackV1Available: oc
    .route({
      method: 'POST',
      path: '/wayback/v1/available',
      successDescription: 'Nominal Availability results',
    })
    .input(
      type({
        url: type('string'),
        'timestamp?': type('string'),
        'callback?': type('string'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'closest?': type("'either' | 'before' | 'after'"),
        'status_code?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              200,
              201,
              202,
              203,
              204,
              205,
              206,
              300,
              301,
              302,
              303,
              304,
              305,
              306,
              307,
              308,
              400,
              401,
              402,
              403,
              404,
              405,
              406,
              407,
              408,
              409,
              410,
              411,
              412,
              413,
              414,
              415,
              416,
              417,
              418,
              421,
              426,
              428,
              429,
              431,
              500,
              501,
              502,
              503,
              504,
              505,
              506,
              507,
              511,
            ),
          ),
        'tag?': type('string'),
      }),
    )
    .output(AvailabilityResultsSchema),
}
