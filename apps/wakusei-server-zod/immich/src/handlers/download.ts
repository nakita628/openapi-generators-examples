import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      key: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      archiveName: z
        .string()
        .meta({ description: 'The name of the archive to download, without extension' })
        .exactOptional(),
      assetIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Asset IDs' }),
      edited: z
        .boolean()
        .meta({ description: 'Download edited asset if available' })
        .exactOptional(),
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
    z.object({
      key: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      albumId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .meta({ description: 'Album ID to download' })
        .exactOptional(),
      archiveSize: z
        .int()
        .min(1)
        .max(9007199254740991)
        .meta({ description: 'Archive size limit in bytes' })
        .exactOptional(),
      assetIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Asset IDs to download' })
        .exactOptional(),
      userId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .meta({ description: 'User ID to download assets from' })
        .exactOptional(),
    }),
  )
  .output(DownloadResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
