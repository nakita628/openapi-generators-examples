import { os } from '@orpc/server'
import * as v from 'valibot'
import { BatchGetMembershipDatasourcesResponseSchema, GraphArnSchema } from '../components'

export const postMembershipDatasourcesGet = os
  .route({
    method: 'POST',
    path: '/membership/datasources/get',
    description: 'Gets information on the data source package history for an account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArns: v.pipe(
        v.pipe(v.array(GraphArnSchema), v.minLength(1), v.maxLength(50)),
        v.description('The ARN of the behavior graph.'),
      ),
    }),
  )
  .output(BatchGetMembershipDatasourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembershipRemoval = os
  .route({
    method: 'POST',
    path: '/membership/removal',
    description:
      '<p>Removes the member account from the specified behavior graph. This operation can only be called by an invited member account that has the <code>ENABLED</code> status.</p> <p> <code>DisassociateMembership</code> cannot be called by an organization account in the organization behavior graph. For the organization behavior graph, the Detective administrator account determines which organization accounts to enable or disable as member accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description(
          "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
