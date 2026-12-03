import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateLFTagResponseSchema, LFTagValueSchema } from '../components'

export const postCreateLFTag = os
  .route({
    method: 'POST',
    path: '/CreateLFTag',
    description: 'Creates an LF-tag with the specified name and values.',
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
        v.description('The key-name for the LF-tag.'),
      ),
      TagValues: v.pipe(
        v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of possible values an attribute can take.'),
      ),
    }),
  )
  .output(CreateLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
