import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResourcesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const listresourcesRouter = t.router({
  postListresources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceOwner: Schema.Literals(['SELF', 'OTHER-ACCOUNTS']).annotate({
            description:
              '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
          }),
          principal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies that you want to list only the resource shares that are associated with the specified principal.',
            }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
            }),
          ),
          resourceArns: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
            }),
          ),
          resourceShareArns: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
            }),
          ),
          resourceRegionScope: Schema.optionalKey(
            Schema.Literals(['ALL', 'REGIONAL', 'GLOBAL']).annotate({
              description:
                '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
