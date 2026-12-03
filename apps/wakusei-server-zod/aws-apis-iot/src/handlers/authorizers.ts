import { os } from '@orpc/server'
import * as z from 'zod'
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
      status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
    }),
  )
  .output(ListAuthorizersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
