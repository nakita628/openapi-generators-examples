import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ addonName: z.string(), addonVersion: z.string() }))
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
    z.object({
      kubernetesVersion: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      addonName: z.string().exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      publishers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      owners: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeAddonVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
