import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeEntityResponseSchema } from '../components'

export const getDescribeEntityCatalogEntityId = os
  .route({
    method: 'GET',
    path: '/DescribeEntity#catalog&entityId',
    description: 'Returns the metadata and content of the entity.',
    successDescription: 'Success',
  })
  .input(
    type({
      catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      entityId: type('string')
        .and(/^[\w\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DescribeEntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
