import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      marker: z
        .string()
        .regex(/[A-Za-z0-9+\/]+={0,2}/)
        .max(1024)
        .exactOptional(),
      isAscendingOrder: z.stringbool().exactOptional(),
      templateName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(36)
        .exactOptional(),
    }),
  )
  .output(ListCACertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
