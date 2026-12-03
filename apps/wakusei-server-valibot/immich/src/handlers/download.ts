import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      key: v.optional(v.string()),
      slug: v.optional(v.string()),
      archiveName: v.optional(
        v.pipe(v.string(), v.description('The name of the archive to download, without extension')),
      ),
      assetIds: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        v.description('Asset IDs'),
      ),
      edited: v.optional(v.pipe(v.boolean(), v.description('Download edited asset if available'))),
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
    v.object({
      key: v.optional(v.string()),
      slug: v.optional(v.string()),
      albumId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('Album ID to download'),
        ),
      ),
      archiveSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
          v.description('Archive size limit in bytes'),
        ),
      ),
      assetIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('Asset IDs to download'),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('User ID to download assets from'),
        ),
      ),
    }),
  )
  .output(DownloadResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
