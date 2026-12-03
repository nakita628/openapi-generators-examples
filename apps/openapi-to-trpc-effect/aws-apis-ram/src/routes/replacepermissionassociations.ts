import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReplacePermissionAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const replacepermissionassociationsRouter = t.router({
  postReplacepermissionassociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromPermissionArn: Schema.String.annotate({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
          }),
          fromPermissionVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
            }),
          ),
          toPermissionArn: Schema.String.annotate({
            description:
              '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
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
    .output(Schema.toStandardSchemaV1(ReplacePermissionAssociationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
