import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetResourceShareInvitationsResponseSchema, StringSchema } from '../components'

export const postGetresourceshareinvitations = os
  .route({
    method: 'POST',
    path: '/getresourceshareinvitations',
    description: 'Retrieves details about invitations that you have received for resource shares.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'resourceShareInvitationArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
        ),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
        ),
    }),
  )
  .output(GetResourceShareInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
