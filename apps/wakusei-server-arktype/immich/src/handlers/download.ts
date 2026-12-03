import { os } from '@orpc/server'
import { type } from 'arktype'
import { DownloadResponseDtoSchema } from '../components'

export const postDownloadArchive = os
  .route({
    method: 'POST',
    path: '/download/archive',
    tags: ['Download'],
    summary: 'Download asset archive',
    description:
      'Download a ZIP archive containing the specified assets. The assets must have been previously requested via the "getDownloadInfo" endpoint.',
  })
  .input(
    type({
      'key?': type('string'),
      'slug?': type('string'),
      'archiveName?': type('string').describe(
        'The name of the archive to download, without extension',
      ),
      assetIds: type(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      )
        .array()
        .describe('Asset IDs'),
      'edited?': type('boolean').describe('Download edited asset if available'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDownloadInfo = os
  .route({
    method: 'POST',
    path: '/download/info',
    tags: ['Download'],
    summary: 'Retrieve download information',
    description:
      'Retrieve information about how to request a download for the specified assets or album. The response includes groups of assets that can be downloaded together.',
    successStatus: 201,
  })
  .input(
    type({
      'key?': type('string'),
      'slug?': type('string'),
      'albumId?': type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .describe('Album ID to download'),
      'archiveSize?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
        'Archive size limit in bytes',
      ),
      'assetIds?': type(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      )
        .array()
        .describe('Asset IDs to download'),
      'userId?': type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .describe('User ID to download assets from'),
    }),
  )
  .output(DownloadResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
