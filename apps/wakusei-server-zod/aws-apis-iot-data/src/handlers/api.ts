import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListNamedShadowsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
