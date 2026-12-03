import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourceSharesResponseSchema, StringSchema, TagFilterSchema } from '../components'

const t = initTRPC.create()

export const getresourcesharesRouter = t.router({
  postGetresourceshares: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceShareArns: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
            ),
          ),
        ),
        resourceShareStatus: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED']),
            v.description(
              'Specifies that you want to retrieve details of only those resource shares that have this status.',
            ),
          ),
        ),
        resourceOwner: v.pipe(
          v.picklist(['SELF', 'OTHER-ACCOUNTS']),
          v.description(
            '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the name of an individual resource share that you want to retrieve details about.',
            ),
          ),
        ),
        tagFilters: v.optional(
          v.pipe(
            v.array(TagFilterSchema),
            v.description(
              'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
            ),
          ),
        ),
        permissionArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
            ),
          ),
        ),
        permissionVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
            ),
          ),
        ),
      }),
    )
    .output(GetResourceSharesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
