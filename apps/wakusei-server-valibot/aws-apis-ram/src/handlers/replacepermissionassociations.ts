import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReplacePermissionAssociationsResponseSchema } from '../components'

export const postReplacepermissionassociations = os
  .route({
    method: 'POST',
    path: '/replacepermissionassociations',
    description:
      '<p>Updates all resource shares that use a managed permission to a different managed permission. This operation always applies the default version of the target managed permission. You can optionally specify that the update applies to only resource shares that currently use a specified version. This enables you to update to the latest version, without changing the which managed permission is used.</p> <p>You can use this operation to update all of your resource shares to use the current default version of the permission by specifying the same value for the <code>fromPermissionArn</code> and <code>toPermissionArn</code> parameters.</p> <p>You can use the optional <code>fromPermissionVersion</code> parameter to update only those resources that use a specified version of the managed permission to the new managed permission.</p> <important> <p>To successfully perform this operation, you must have permission to update the resource-based policy on all affected resource types.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      fromPermissionArn: v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
        ),
      ),
      fromPermissionVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
          ),
        ),
      ),
      toPermissionArn: v.pipe(
        v.string(),
        v.description(
          '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          ),
        ),
      ),
    }),
  )
  .output(ReplacePermissionAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
