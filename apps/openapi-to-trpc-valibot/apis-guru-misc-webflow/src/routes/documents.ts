import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          datasetId: v.string(),
          nextToken: v.string(),
          order: v.string(),
          documentId: v.string(),
          consentId: v.string(),
          maxResults: v.string(),
          sortBy: v.string(),
        }),
      ),
    )
    .output(DocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(PostDocumentsSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          consentId: v.string(),
          datasetId: v.string(),
          nextToken: v.string(),
          maxResults: v.string(),
        }),
      ),
    )
    .output(DocumentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocuments: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(v.object({ documentId: v.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(v.object({ documentId: v.string() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocumentsDocumentId: t.procedure
    .input(v.object({ documentId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsDocumentId: t.procedure
    .input(
      v.object({
        documentId: v.string(),
        datasetId: v.optional(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        groundTruth: v.optional(
          v.nullable(
            v.array(
              v.strictObject({
                label: v.pipe(
                  v.string(),
                  v.regex(/^[0-9A-Za-z-_]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(36),
                ),
                value: v.union([
                  v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
                  v.nullable(v.boolean()),
                  v.nullable(v.number()),
                  v.nullable(GroundTruthListSchema),
                ]),
              }),
            ),
          ),
        ),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
