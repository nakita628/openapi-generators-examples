import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceOutputSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceARN: Schema.String.check(
            Schema.isPattern(
              /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
          }),
          Tags: Schema.Array(TagSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
