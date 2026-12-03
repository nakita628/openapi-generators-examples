import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDistributionConfigurationResponseSchema,
  DistributionSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const CreateDistributionConfigurationRouter = t.router({
  putCreateDistributionConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/),
          ).annotate({ description: 'The name of the distribution configuration.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The description of the distribution configuration.' }),
          ),
          distributions: Schema.Array(DistributionSchema).annotate({
            description: 'The distributions of the distribution configuration.',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'The tags of the distribution configuration.',
            }),
          ),
          clientToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({ description: 'The idempotency token of the distribution configuration.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDistributionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
