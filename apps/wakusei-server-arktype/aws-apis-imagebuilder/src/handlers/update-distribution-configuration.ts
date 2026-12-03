import { os } from '@orpc/server'
import { type } from 'arktype'
import { DistributionSchema, UpdateDistributionConfigurationResponseSchema } from '../components'

export const putUpdateDistributionConfiguration = os
  .route({
    method: 'PUT',
    path: '/UpdateDistributionConfiguration',
    description:
      'Updates a new distribution configuration. Distribution configurations define and configure the outputs of your pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      distributionConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the distribution configuration.'),
      distributions: type(DistributionSchema)
        .array()
        .describe('The distributions of the distribution configuration.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token of the distribution configuration.'),
    }),
  )
  .output(UpdateDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
