import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollections: t.procedure
    .input(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionId: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionId: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadata: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadata: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                'application/json': {
                  data: {
                    attributes: {
                      guid: 'test0',
                      subjects: '5fd228b7e64e1300aa99ee15',
                      volume: 'test',
                    },
                    type: 'collected-metadata',
                  },
                },
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        cgm_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                'application/json': {
                  data: {
                    attributes: {
                      guid: 'test0',
                      subjects: '5fd228b7e64e1300aa99ee15',
                      volume: 'test',
                    },
                    type: 'collected-metadata',
                  },
                },
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: t.procedure
    .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        cgm_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } },
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmIdSubjects: t.procedure
    .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedNodes: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                data: [
                  { id: 'guid0', type: 'linked_nodes' },
                  { id: 'newid', type: 'linked_nodes' },
                  { id: 'test2', type: 'linked_nodes' },
                  { id: 'guid4', type: 'linked_nodes' },
                ],
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                data: [
                  { id: 'guid0', type: 'linked_nodes' },
                  { id: 'newid', type: 'linked_nodes' },
                  { id: 'test2', type: 'linked_nodes' },
                  { id: 'guid4', type: 'linked_nodes' },
                ],
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedPreprints: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedRegistrations: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                data: [
                  { id: 'guid0', type: 'linked_registrations' },
                  { id: 'newid', type: 'linked_registrations' },
                  { id: 'test2', type: 'linked_registrations' },
                  { id: 'guid4', type: 'linked_registrations' },
                ],
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                data: [
                  { id: 'guid0', type: 'linked_registrations' },
                  { id: 'newid', type: 'linked_registrations' },
                  { id: 'test2', type: 'linked_registrations' },
                  { id: 'guid4', type: 'linked_registrations' },
                ],
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
