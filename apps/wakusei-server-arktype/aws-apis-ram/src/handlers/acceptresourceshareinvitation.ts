import { os } from '@orpc/server'
import { type } from 'arktype'
import { AcceptResourceShareInvitationResponseSchema } from '../components'

export const postAcceptresourceshareinvitation = os
  .route({
    method: 'POST',
    path: '/acceptresourceshareinvitation',
    description:
      'Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceShareInvitationArn: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    }),
  )
  .output(AcceptResourceShareInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
