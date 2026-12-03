import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeAddonConfigurationResponseSchema,
  DescribeAddonVersionsResponseSchema,
  StringSchema,
} from '../components'

export const getAddonsConfigurationSchemasAddonNameAddonVersion = os
  .route({
    method: 'GET',
    path: '/addons/configuration-schemas#addonName&addonVersion',
    description: 'Returns configuration options.',
    successDescription: 'Success',
  })
  .input(type({ addonName: type('string'), addonVersion: type('string') }))
  .output(DescribeAddonConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddonsSupportedVersions = os
  .route({
    method: 'GET',
    path: '/addons/supported-versions',
    description:
      'Describes the versions for an add-on. Information such as the Kubernetes versions that you can use the add-on with, the <code>owner</code>, <code>publisher</code>, and the <code>type</code> of the add-on are returned. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'kubernetesVersion?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'addonName?': type('string'),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'publishers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'owners?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    }),
  )
  .output(DescribeAddonVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
