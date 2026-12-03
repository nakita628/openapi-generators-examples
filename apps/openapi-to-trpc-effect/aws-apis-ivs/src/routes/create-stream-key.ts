import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStreamKeyResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateStreamKeyRouter = t.router({
  postCreateStreamKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelArn: Schema.String.check(
            Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'ARN of the channel for which to create the stream key.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateStreamKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
