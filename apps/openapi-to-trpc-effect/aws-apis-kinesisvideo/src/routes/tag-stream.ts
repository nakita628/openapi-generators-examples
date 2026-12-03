import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagStreamOutputSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagStreamRouter = t.router({
  postTagStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StreamARN: Schema.optionalKey(
            Schema.String.check(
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
                'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
            }),
          ),
          StreamName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'The name of the stream that you want to add the tag or tags to.',
            }),
          ),
          Tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
