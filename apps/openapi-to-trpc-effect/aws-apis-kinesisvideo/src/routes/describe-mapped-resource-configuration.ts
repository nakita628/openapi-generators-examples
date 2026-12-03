import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMappedResourceConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const describeMappedResourceConfigurationRouter = t.router({
  postDescribeMappedResourceConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          StreamName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The name of the stream.' }),
          ),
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
            ).annotate({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeMappedResourceConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
