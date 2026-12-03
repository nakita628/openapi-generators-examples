import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteLFTagResponseSchema } from '../components'

export const postDeleteLFTag = os
  .route({
    method: 'POST',
    path: '/DeleteLFTag',
    description:
      'Deletes the specified LF-tag given a key name. If the input parameter tag key was not found, then the operation will throw an exception. When you delete an LF-tag, the <code>LFTagPolicy</code> attached to the LF-tag becomes invalid. If the deleted LF-tag was still assigned to any resource, the tag policy attach to the deleted LF-tag will no longer be applied to the resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      TagKey: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('The key-name for the LF-tag to delete.'),
      ),
    }),
  )
  .output(DeleteLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
