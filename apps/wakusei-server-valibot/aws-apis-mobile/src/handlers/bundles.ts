import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')) }))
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
    v.object({
      bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')),
      projectId: v.optional(v.pipe(v.string(), v.description(' Unique project identifier. '))),
      platform: v.optional(
        v.pipe(
          v.picklist(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT']),
          v.description(' Developer desktop or target mobile app or website platform. '),
        ),
      ),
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(' Maximum number of records to list in a single response. '),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          ),
        ),
      ),
    }),
  )
  .output(ListBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
