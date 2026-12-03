import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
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
    type({
      name: type('string').describe('The name of the archive.'),
      'description?': type('string').describe('The description of the archive.'),
      'storage_policy_id?': type('string').describe(
        'The ID of the storage policy that the archive is assigned to.',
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
    type({
      archive_id: type('string'),
      'name?': type('string').describe('The name of the archive.'),
      'description?': type('string').describe('The description of the archive.'),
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
  .input(type({ archive_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
