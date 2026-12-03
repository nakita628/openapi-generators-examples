import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listpermissionsRouter = t.router({
  postListpermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
            }),
          ),
          permissionType: Schema.optionalKey(
            Schema.Literals(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED']).annotate({
              description:
                "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
