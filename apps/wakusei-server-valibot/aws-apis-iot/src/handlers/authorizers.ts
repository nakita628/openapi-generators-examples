import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAuthorizersResponseSchema } from '../components'

export const getAuthorizers = os
  .route({
    method: 'GET',
    path: '/authorizers/',
    description:
      '<p>Lists the authorizers registered in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuthorizers</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      marker: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
      ),
      isAscendingOrder: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      status: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
    }),
  )
  .output(ListAuthorizersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
