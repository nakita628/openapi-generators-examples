import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { APISchema, APIsSchema, MetricsSchema } from './components'

export const contract = {
  getListJson: oc
    .route({
      method: 'GET',
      path: '/list.json',
      tags: ['APIs'],
      summary: 'List all APIs',
      description:
        'List all APIs in the directory.\nReturns links to the OpenAPI definitions for each API in the directory.\nIf API exist in multiple versions `preferred` one is explicitly marked.\nSome basic info from the OpenAPI definition is cached inside each object.\nThis allows you to generate some simple views without needing to fetch the OpenAPI definition for each API.\n',
    })
    .output(APIsSchema),
  getMetricsJson: oc
    .route({
      method: 'GET',
      path: '/metrics.json',
      tags: ['APIs'],
      summary: 'Get basic metrics',
      description:
        'Some basic metrics for the entire directory.\nJust stunning numbers to put on a front page and are intended purely for WoW effect :)\n',
    })
    .output(MetricsSchema),
  getProvidersJson: oc
    .route({
      method: 'GET',
      path: '/providers.json',
      tags: ['APIs'],
      summary: 'List all providers',
      description: 'List all the providers in the directory\n',
    })
    .output(
      type({
        'data?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
  getSpecsProviderApiJson: oc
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
    .output(APISchema),
  getSpecsProviderServiceApiJson: oc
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
    .output(APISchema),
  getProviderJson: oc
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
    .output(APIsSchema),
  getProviderServicesJson: oc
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
    ),
}
