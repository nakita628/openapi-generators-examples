import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPermissionVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listpermissionversionsRouter = t.router({
  postListpermissionversions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        permissionArn: v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
          ),
        ),
      }),
    )
    .output(ListPermissionVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
