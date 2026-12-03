import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetResourceSharesResponseSchema, StringSchema, TagFilterSchema } from '../components'

export const postGetresourceshares = os
  .route({
    method: 'POST',
    path: '/getresourceshares',
    description:
      'Retrieves details about the resource shares that you own or that are shared with you.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        ),
      'resourceShareStatus?': type(
        "'PENDING' | 'ACTIVE' | 'FAILED' | 'DELETING' | 'DELETED'",
      ).describe(
        'Specifies that you want to retrieve details of only those resource shares that have this status.',
      ),
      resourceOwner: type("'SELF' | 'OTHER-ACCOUNTS'").describe(
        '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      ),
      'name?': type('string').describe(
        'Specifies the name of an individual resource share that you want to retrieve details about.',
      ),
      'tagFilters?': type(TagFilterSchema)
        .array()
        .describe(
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        ),
      'permissionArn?': type('string').describe(
        'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      ),
      'permissionVersion?': type('number.integer').describe(
        'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
      ),
    }),
  )
  .output(GetResourceSharesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
