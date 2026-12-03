import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArchiveSchema, ArchivesSchema } from '../components'

export const getArchives = os
  .route({
    method: 'GET',
    path: '/archives',
    tags: ['Archives'],
    summary: 'List archives',
    description:
      'Retrieves archives for an enterprise.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
    successDescription: 'Returns a list of archives in the enterprise.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      marker: v.optional(v.string()),
    }),
  )
  .output(ArchivesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArchives = os
  .route({
    method: 'POST',
    path: '/archives',
    tags: ['Archives'],
    summary: 'Create archive',
    description:
      'Creates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
    successStatus: 201,
    successDescription: 'Returns a new archive object.',
  })
  .input(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the archive.'),
        v.metadata({ examples: ['Some Archive'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the archive.'),
          v.metadata({ examples: ['This is an archive for important documents.'] }),
        ),
      ),
      storage_policy_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the storage policy that the archive is assigned to.'),
          v.metadata({ examples: ['100001'] }),
        ),
      ),
    }),
  )
  .output(ArchiveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putArchivesArchiveId = os
  .route({
    method: 'PUT',
    path: '/archives/{archive_id}',
    tags: ['Archives'],
    summary: 'Update archive',
    description:
      'Updates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
    successDescription: 'Returns the updated archive object.',
  })
  .input(
    v.object({
      archive_id: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the archive.'),
          v.metadata({ examples: ['Some Archive'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the archive.'),
          v.metadata({ examples: ['This is an archive for important documents.'] }),
        ),
      ),
    }),
  )
  .output(ArchiveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteArchivesArchiveId = os
  .route({
    method: 'DELETE',
    path: '/archives/{archive_id}',
    tags: ['Archives'],
    summary: 'Delete archive',
    description:
      'Permanently deletes an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).\n\n<Danger>\nThis endpoint is currently unavailable. Please contact support for assistance.\n</Danger>',
    successStatus: 204,
    successDescription: 'Returns an empty response when the archive has been deleted.',
  })
  .input(v.object({ archive_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
