import { os } from '@orpc/server'
import * as v from 'valibot'

export const putInvitation = os
  .route({
    method: 'PUT',
    path: '/invitation',
    description:
      '<p>Accepts an invitation for the member account to contribute data to a behavior graph. This operation can only be called by an invited member account. </p> <p>The request provides the ARN of behavior graph.</p> <p>The member account status in the graph must be <code>INVITED</code>.</p>',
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
          '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationRemoval = os
  .route({
    method: 'POST',
    path: '/invitation/removal',
    description:
      '<p>Rejects an invitation to contribute the account data to a behavior graph. This operation must be called by an invited member account that has the <code>INVITED</code> status.</p> <p> <code>RejectInvitation</code> cannot be called by an organization account in the organization behavior graph. In the organization behavior graph, organization accounts do not receive an invitation.</p>',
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
          "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
