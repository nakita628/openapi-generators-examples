import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      policyName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      marker: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
      ),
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
    }),
  )
  .output(ListTargetsForPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
