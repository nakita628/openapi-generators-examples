import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
} from '../components'

export const getTargetResourceTypesResourceType = os
  .route({
    method: 'GET',
    path: '/targetResourceTypes/{resourceType}',
    description: 'Gets information about the specified resource type.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceType: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetTargetResourceTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetResourceTypes = os
  .route({
    method: 'GET',
    path: '/targetResourceTypes',
    description: 'Lists the target resource types.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListTargetResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
