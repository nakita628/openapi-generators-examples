import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeChangeSetResponseSchema } from '../components'

export const getDescribeChangeSetCatalogChangeSetId = os
  .route({
    method: 'GET',
    path: '/DescribeChangeSet#catalog&changeSetId',
    description: 'Provides information about a given change set.',
    successDescription: 'Success',
  })
  .input(
    type({
      catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      changeSetId: type('string')
        .and(/^[\w\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DescribeChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
