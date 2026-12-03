import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetResourceShareAssociationsResponseSchema, StringSchema } from '../components'

export const postGetresourceshareassociations = os
  .route({
    method: 'POST',
    path: '/getresourceshareassociations',
    description:
      'Retrieves the lists of resources and principals that associated for resource shares that you own.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      associationType: type("'PRINCIPAL' | 'RESOURCE'").describe(
        '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      ),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        ),
      'resourceArn?': type('string').describe(
        '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
      ),
      'principal?': type('string').describe(
        '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
      ),
      'associationStatus?': type(
        "'ASSOCIATING' | 'ASSOCIATED' | 'FAILED' | 'DISASSOCIATING' | 'DISASSOCIATED'",
      ).describe('Specifies that you want to retrieve only associations that have this status.'),
    }),
  )
  .output(GetResourceShareAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
