import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDistributionConfigurationResponseSchema,
  DistributionSchema,
  TagValueSchema,
} from '../components'

export const putCreateDistributionConfiguration = os
  .route({
    method: 'PUT',
    path: '/CreateDistributionConfiguration',
    description:
      'Creates a new distribution configuration. Distribution configurations define and configure the outputs of your pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the distribution configuration.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the distribution configuration.'),
      distributions: type(DistributionSchema)
        .array()
        .describe('The distributions of the distribution configuration.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags of the distribution configuration.',
      ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token of the distribution configuration.'),
    }),
  )
  .output(CreateDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
