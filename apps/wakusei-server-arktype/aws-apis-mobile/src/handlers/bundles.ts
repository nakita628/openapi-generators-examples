import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ bundleId: type('string').describe(' Unique bundle identifier. ') }))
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
    type({
      bundleId: type('string').describe(' Unique bundle identifier. '),
      'projectId?': type('string').describe(' Unique project identifier. '),
      'platform?': type(
        "'OSX' | 'WINDOWS' | 'LINUX' | 'OBJC' | 'SWIFT' | 'ANDROID' | 'JAVASCRIPT'",
      ).describe(' Developer desktop or target mobile app or website platform. '),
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(' Maximum number of records to list in a single response. '),
      'nextToken?': type('string').describe(
        ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
      ),
    }),
  )
  .output(ListBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
