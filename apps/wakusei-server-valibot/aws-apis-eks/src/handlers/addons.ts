import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ addonName: v.string(), addonVersion: v.string() }))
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
    v.object({
      kubernetesVersion: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
      addonName: v.optional(v.string()),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      publishers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      owners: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
    }),
  )
  .output(DescribeAddonVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
