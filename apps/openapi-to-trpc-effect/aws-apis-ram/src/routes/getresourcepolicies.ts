import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourcePoliciesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourcepoliciesRouter = t.router({
  postGetresourcepolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceArns: Schema.Array(StringSchema).annotate({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
          }),
          principal: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the principal.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResourcePoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
