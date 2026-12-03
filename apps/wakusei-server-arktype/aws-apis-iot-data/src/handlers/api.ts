import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListNamedShadowsForThingResponseSchema } from '../components'

export const getApiThingsShadowListNamedShadowsForThingThingName = os
  .route({
    method: 'GET',
    path: '/api/things/shadow/ListNamedShadowsForThing/{thingName}',
    description:
      '<p>Lists the shadows for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListNamedShadowsForThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListNamedShadowsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
