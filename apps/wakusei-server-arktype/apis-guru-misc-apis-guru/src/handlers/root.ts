import { os } from '@orpc/server'
import { type } from 'arktype'
import { APIsSchema } from '../components'

export const getProviderJson = os
  .route({
    method: 'GET',
    path: '/{provider}.json',
    tags: ['APIs'],
    summary: 'List all APIs for a particular provider',
    description:
      'List all APIs in the directory for a particular providerName\nReturns links to the individual API entry for each API.\n',
  })
  .input(
    type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(APIsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProviderServicesJson = os
  .route({
    method: 'GET',
    path: '/{provider}/services.json',
    tags: ['APIs'],
    summary: 'List all serviceNames for a particular provider',
    description: 'List all serviceNames in the directory for a particular providerName\n',
  })
  .input(
    type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(
    type({
      'data?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
