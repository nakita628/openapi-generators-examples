import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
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
  .output(ListPrincipalThingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
