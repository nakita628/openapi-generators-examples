import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetDefaultPermissionVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const setdefaultpermissionversionRouter = t.router({
  postSetdefaultpermissionversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionArn: Schema.String.annotate({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
          }),
          permissionVersion: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
          }),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetDefaultPermissionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
