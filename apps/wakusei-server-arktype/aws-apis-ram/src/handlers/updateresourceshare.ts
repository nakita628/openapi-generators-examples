import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateResourceShareResponseSchema } from '../components'

export const postUpdateresourceshare = os
  .route({
    method: 'POST',
    path: '/updateresourceshare',
    description: 'Modifies some of the properties of the specified resource share.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceShareArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      ),
      'name?': type('string').describe(
        'If specified, the new name that you want to attach to the resource share.',
      ),
      'allowExternalPrincipals?': type('boolean').describe(
        'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    }),
  )
  .output(UpdateResourceShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
