import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeBundleResultSchema,
  ExportBundleResultSchema,
  ListBundlesResultSchema,
} from '../components'

export const getBundlesBundleId = os
  .route({
    method: 'GET',
    path: '/bundles/{bundleId}',
    description: ' Get the bundle details for the requested bundle id. ',
    successDescription: 'Success',
  })
  .input(z.object({ bundleId: z.string().meta({ description: ' Unique bundle identifier. ' }) }))
  .output(DescribeBundleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBundlesBundleId = os
  .route({
    method: 'POST',
    path: '/bundles/{bundleId}',
    description:
      ' Generates customized software development kit (SDK) and or tool packages used to integrate mobile web or mobile app clients with backend AWS resources. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      bundleId: z.string().meta({ description: ' Unique bundle identifier. ' }),
      projectId: z.string().meta({ description: ' Unique project identifier. ' }).exactOptional(),
      platform: z
        .enum(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT'])
        .meta({ description: ' Developer desktop or target mobile app or website platform. ' })
        .exactOptional(),
    }),
  )
  .output(ExportBundleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBundles = os
  .route({
    method: 'GET',
    path: '/bundles',
    description: ' List all available bundles. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: ' Maximum number of records to list in a single response. ' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        })
        .exactOptional(),
    }),
  )
  .output(ListBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
