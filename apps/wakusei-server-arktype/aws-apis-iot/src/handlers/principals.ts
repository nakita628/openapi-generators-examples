import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListPrincipalThingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
