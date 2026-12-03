import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCACertificatesResponseSchema } from '../components'

export const getCacertificates = os
  .route({
    method: 'GET',
    path: '/cacertificates',
    description:
      '<p>Lists the CA certificates registered for your Amazon Web Services account.</p> <p>The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCACertificates</a> action.</p>',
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
      templateName: v.optional(
        v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      ),
    }),
  )
  .output(ListCACertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
