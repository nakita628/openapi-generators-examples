import { os } from '@orpc/server'
import { type } from 'arktype'
import { LFTagValueSchema, UpdateLFTagResponseSchema } from '../components'

export const postUpdateLFTag = os
  .route({
    method: 'POST',
    path: '/UpdateLFTag',
    description:
      'Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key\'s value. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag for which to add or delete values.'),
      'TagValuesToDelete?': type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of LF-tag values to delete from the LF-tag.'),
      'TagValuesToAdd?': type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of LF-tag values to add from the LF-tag.'),
    }),
  )
  .output(UpdateLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
