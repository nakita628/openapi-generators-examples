import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPolicyPrincipalsResponseSchema } from '../components'

export const getPolicyPrincipalsXAmznIotPolicy = os
  .route({
    method: 'GET',
    path: '/policy-principals#x-amzn-iot-policy',
    description:
      '<p>Lists the principals associated with the specified policy.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>ListTargetsForPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicyPrincipals</a> action.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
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
      isAscendingOrder: z.stringbool().exactOptional(),
    }),
  )
  .output(ListPolicyPrincipalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
