import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionDescriptionSchema,
  CollectionFullNoElementsSchema,
  CollectionFullSchema,
  CollectionIdSchema,
  CollectionTypeSchema,
  DistributionLevelIdSchema,
  ModelIdSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  postCollectionsAdd: t.procedure
    .input(v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]))
    .output(v.partial(v.object({ Collection: CollectionAddEditSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsEditCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.union([CollectionIdSchema, UUIDSchema]),
        type: v.optional(CollectionTypeSchema),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign Collection'] }),
          ),
        ),
        description: v.optional(CollectionDescriptionSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
      }),
    )
    .output(v.partial(v.object({ Collection: CollectionAddEditSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsDeleteCollectionId: t.procedure
    .input(v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/collections/delete/1'] })),
          id: ModelIdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsViewCollectionId: t.procedure
    .input(v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Collection: CollectionFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsIndexFilter: t.procedure
    .input(
      v.object({
        filter: v.picklist(['my_collections', 'org_collections']),
        'Collection.uuid': v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.metadata({ examples: ['c99506a6-%'] })),
        ),
        'Collection.type': v.optional(v.pipe(v.string(), v.metadata({ examples: ['campaign%'] }))),
        'Collection.name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign%'] }),
          ),
        ),
      }),
    )
    .output(v.array(v.partial(v.object({ Collection: CollectionFullNoElementsSchema }))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
