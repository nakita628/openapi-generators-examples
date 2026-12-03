import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postAnythingAllParamTypesIdId2: oc
    .route({
      method: 'POST',
      path: '/anything/all-param-types/{id}/{id2}',
      summary: 'Utilizes all available parameter types.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id2: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'queryParam?': type('string'),
        'queryParam2?': type('string'),
        'name?': type('string'),
        'status?': type("'available' | 'pending' | 'sold'").describe(
          'An enum with available options',
        ),
      }),
    ),
}
