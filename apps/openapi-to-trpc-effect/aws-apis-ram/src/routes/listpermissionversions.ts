import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPermissionVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listpermissionversionsRouter = t.router({
  postListpermissionversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          permissionArn: Schema.String.annotate({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPermissionVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
