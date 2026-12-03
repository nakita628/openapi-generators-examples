import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourceShareInvitationsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourceshareinvitationsRouter = t.router({
  postGetresourceshareinvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceShareInvitationArns: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
            }),
          ),
          resourceShareArns: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResourceShareInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
