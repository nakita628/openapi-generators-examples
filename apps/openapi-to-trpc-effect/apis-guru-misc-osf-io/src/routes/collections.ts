import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          cgm_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          cgm_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              {
                'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } },
              },
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmIdSubjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedPreprints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedRegistrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
