import { os } from '@orpc/server'
import { type } from 'arktype'
import { APISchema } from '../components'

export const getSpecsProviderApiJson = os
  .route({
    method: 'GET',
    path: '/specs/{provider}/{api}.json',
    tags: ['APIs'],
    summary: 'Retrieve one version of a particular API',
    description:
      'Returns the API entry for one specific version of an API where there is no serviceName.',
  })
  .input(
    type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      api: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(APISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpecsProviderServiceApiJson = os
  .route({
    method: 'GET',
    path: '/specs/{provider}/{service}/{api}.json',
    tags: ['APIs'],
    summary: 'Retrieve one version of a particular API with a serviceName.',
    description:
      'Returns the API entry for one specific version of an API where there is a serviceName.',
  })
  .input(
    type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      service: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      api: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(APISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
