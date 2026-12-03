import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourceShareAssociationsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourceshareassociationsRouter = t.router({
  postGetresourceshareassociations: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        associationType: v.pipe(
          v.picklist(['PRINCIPAL', 'RESOURCE']),
          v.description(
            '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
          ),
        ),
        resourceShareArns: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
            ),
          ),
        ),
        resourceArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
            ),
          ),
        ),
        principal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
            ),
          ),
        ),
        associationStatus: v.optional(
          v.pipe(
            v.picklist(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED']),
            v.description(
              'Specifies that you want to retrieve only associations that have this status.',
            ),
          ),
        ),
      }),
    )
    .output(GetResourceShareAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
