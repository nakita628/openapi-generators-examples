import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAttachedPoliciesResponseSchema } from '../components'

export const postAttachedPoliciesTarget = os
  .route({
    method: 'POST',
    path: '/attached-policies/{target}',
    description:
      '<p>Lists the policies attached to the specified thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAttachedPolicies</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: z.string(),
      recursive: z.stringbool().exactOptional(),
      marker: z
        .string()
        .regex(/[A-Za-z0-9+\/]+={0,2}/)
        .max(1024)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListAttachedPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
