import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourceSharesResponseSchema, StringSchema, TagFilterSchema } from '../components'

const t = initTRPC.create()

export const getresourcesharesRouter = t.router({
  postGetresourceshares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceShareArns: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
            }),
          ),
          resourceShareStatus: Schema.optionalKey(
            Schema.Literals(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED']).annotate({
              description:
                'Specifies that you want to retrieve details of only those resource shares that have this status.',
            }),
          ),
          resourceOwner: Schema.Literals(['SELF', 'OTHER-ACCOUNTS']).annotate({
            description:
              '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name of an individual resource share that you want to retrieve details about.',
            }),
          ),
          tagFilters: Schema.optionalKey(
            Schema.Array(TagFilterSchema).annotate({
              description:
                'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
            }),
          ),
          permissionArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
            }),
          ),
          permissionVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResourceSharesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
