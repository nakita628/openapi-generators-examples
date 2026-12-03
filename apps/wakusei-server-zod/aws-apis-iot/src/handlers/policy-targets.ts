import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTargetsForPolicyResponseSchema } from '../components'

export const postPolicyTargetsPolicyName = os
  .route({
    method: 'POST',
    path: '/policy-targets/{policyName}',
    description:
      '<p>List targets for the specified policy.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTargetsForPolicy</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      policyName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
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
  .output(ListTargetsForPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
