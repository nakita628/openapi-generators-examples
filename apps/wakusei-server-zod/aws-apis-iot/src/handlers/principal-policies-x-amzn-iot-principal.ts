import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPrincipalPoliciesResponseSchema } from '../components'

export const getPrincipalPoliciesXAmznIotPrincipal = os
  .route({
    method: 'GET',
    path: '/principal-policies#x-amzn-iot-principal',
    description:
      '<p>Lists the policies attached to the specified principal. If you use an Cognito identity, the ID must be in <a href="https://docs.aws.amazon.com/cognitoidentity/latest/APIReference/API_GetCredentialsForIdentity.html#API_GetCredentialsForIdentity_RequestSyntax">AmazonCognito Identity format</a>.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>ListAttachedPolicies</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPrincipalPolicies</a> action.</p>',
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
  .output(ListPrincipalPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
