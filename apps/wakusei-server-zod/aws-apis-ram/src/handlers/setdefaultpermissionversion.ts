import { os } from '@orpc/server'
import * as z from 'zod'
import { SetDefaultPermissionVersionResponseSchema } from '../components'

export const postSetdefaultpermissionversion = os
  .route({
    method: 'POST',
    path: '/setdefaultpermissionversion',
    description:
      'Designates the specified version number as the default version for the specified customer managed permission. New resource shares automatically use this new default permission. Existing resource shares continue to use their original permission version, but you can use <a>ReplacePermissionAssociations</a> to update them.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      permissionArn: z
        .string()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
        }),
      permissionVersion: z
        .int()
        .meta({
          description:
            'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
        }),
      clientToken: z
        .string()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(SetDefaultPermissionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
