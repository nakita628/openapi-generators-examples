import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
        v.description('The name of the distribution configuration.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The description of the distribution configuration.'),
        ),
      ),
      distributions: v.pipe(
        v.array(DistributionSchema),
        v.description('The distributions of the distribution configuration.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags of the distribution configuration.'),
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The idempotency token of the distribution configuration.'),
      ),
    }),
  )
  .output(CreateDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
