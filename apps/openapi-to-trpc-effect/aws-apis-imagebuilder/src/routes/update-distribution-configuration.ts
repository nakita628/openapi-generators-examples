import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DistributionSchema, UpdateDistributionConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateDistributionConfigurationRouter = t.router({
  putUpdateDistributionConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distributionConfigurationArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
            ),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
          }),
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
    .output(Schema.toStandardSchemaV1(UpdateDistributionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
