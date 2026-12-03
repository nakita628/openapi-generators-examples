import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionCreationResultSchema } from '../components'

export const postCollections = os
  .route({
    method: 'POST',
    path: '/Collections',
    tags: ['Collection'],
    summary: 'Creates a new collection.',
    successDescription: 'Collection created.',
  })
  .input(
    v.object({
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The name of the collection.')),
      ),
      ids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
          ),
          v.description('Item Ids to add to the collection.'),
        ),
      ),
      parentId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Create the collection within a specific folder.'),
        ),
      ),
      isLocked: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether or not to lock the new collection.'),
        ),
      ),
    }),
  )
  .output(CollectionCreationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdItems = os
  .route({
    method: 'POST',
    path: '/Collections/{collectionId}/Items',
    tags: ['Collection'],
    summary: 'Adds items to a collection.',
    successStatus: 204,
    successDescription: 'Items added to collection.',
  })
  .input(
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The collection id.'),
      ),
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.description('Item ids, comma delimited.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionIdItems = os
  .route({
    method: 'DELETE',
    path: '/Collections/{collectionId}/Items',
    tags: ['Collection'],
    summary: 'Removes items from a collection.',
    successStatus: 204,
    successDescription: 'Items removed from collection.',
  })
  .input(
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The collection id.'),
      ),
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.description('Item ids, comma delimited.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
