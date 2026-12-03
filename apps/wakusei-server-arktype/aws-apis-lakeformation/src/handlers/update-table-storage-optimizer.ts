import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  StorageOptimizerConfigSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../components'

export const postUpdateTableStorageOptimizer = os
  .route({
    method: 'POST',
    path: '/UpdateTableStorageOptimizer',
    description: 'Updates the configuration of the storage optimizers for a table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The Catalog ID of the table.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the database where the table is present.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the table for which to enable the storage optimizer.'),
      StorageOptimizerConfig: type({ '[string]': StorageOptimizerConfigSchema }).describe(
        'Name of the table for which to enable the storage optimizer.',
      ),
    }),
  )
  .output(UpdateTableStorageOptimizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
