import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      TagKey: z
        .string()
        .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .min(1)
        .max(128)
        .meta({ description: 'The key-name for the LF-tag for which to add or delete values.' }),
      TagValuesToDelete: z
        .array(LFTagValueSchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of LF-tag values to delete from the LF-tag.' })
        .exactOptional(),
      TagValuesToAdd: z
        .array(LFTagValueSchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of LF-tag values to add from the LF-tag.' })
        .exactOptional(),
    }),
  )
  .output(UpdateLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
