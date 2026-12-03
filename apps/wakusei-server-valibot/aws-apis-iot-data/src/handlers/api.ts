import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListNamedShadowsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
