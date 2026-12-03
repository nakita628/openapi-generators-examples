import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema))
    .output(z.object({ Collection: CollectionAddEditSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsEditCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z.xor([CollectionIdSchema, UUIDSchema]),
        type: CollectionTypeSchema.exactOptional(),
        name: z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign Collection'] })
          .exactOptional(),
        description: CollectionDescriptionSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ Collection: CollectionAddEditSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsDeleteCollectionId: t.procedure
    .input(z.object({ collectionId: z.xor([CollectionIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Collection deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Collection deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/collections/delete/1'] })
          .exactOptional(),
        id: ModelIdSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsViewCollectionId: t.procedure
    .input(z.object({ collectionId: z.xor([CollectionIdSchema, UUIDSchema]) }))
    .output(z.object({ Collection: CollectionFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsIndexFilter: t.procedure
    .input(
      z.object({
        filter: z.enum(['my_collections', 'org_collections']),
        'Collection.uuid': z
          .string()
          .max(36)
          .meta({ examples: ['c99506a6-%'] })
          .exactOptional(),
        'Collection.type': z
          .string()
          .meta({ examples: ['campaign%'] })
          .exactOptional(),
        'Collection.name': z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign%'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({ Collection: CollectionFullNoElementsSchema.exactOptional() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
