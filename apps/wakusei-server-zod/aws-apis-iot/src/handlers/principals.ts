import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPrincipalThingsResponseSchema } from '../components'

export const getPrincipalsThingsXAmznPrincipal = os
  .route({
    method: 'GET',
    path: '/principals/things#x-amzn-principal',
    description:
      '<p>Lists the things associated with the specified principal. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPrincipalThings</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListPrincipalThingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
