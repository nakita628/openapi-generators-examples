import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlobSchema,
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getBlobs = os
  .route({
    method: 'GET',
    path: '/blobs',
    tags: ['blobs'],
    summary: 'Get all binary large objects (blob)',
    successDescription: 'A JSON object containing a list of blobs',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      hash: z.string().exactOptional(),
      blob_key: z.string().exactOptional(),
      content_type: z.string().exactOptional(),
      filename: z.string().exactOptional(),
      time_last_accessed: z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(BlobSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlobs = os
  .route({
    method: 'POST',
    path: '/blobs',
    tags: ['blobs'],
    summary: 'Create binary large object (blob) metadata',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(BlobSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlobsId = os
  .route({
    method: 'GET',
    path: '/blobs/{id}',
    tags: ['blobs'],
    summary: 'Get binary large object (blob)',
    successDescription: 'A JSON object containing the blob',
  })
  .input(z.object({ id: z.string() }))
  .output(BlobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlobsId = os
  .route({
    method: 'DELETE',
    path: '/blobs/{id}',
    tags: ['blobs'],
    summary: 'Delete binary large object (blob)',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlobsIdDownloadFilename = os
  .route({
    method: 'GET',
    path: '/blobs/{id}/download/{filename}',
    tags: ['blobs'],
    summary: 'Download a binary large object (blob)',
    successDescription: 'The stored binary blob',
  })
  .input(z.object({ id: z.string(), filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlobsIdUpload = os
  .route({
    method: 'POST',
    path: '/blobs/{id}/upload',
    tags: ['blobs'],
    summary: 'Create binary large object (blob)',
    successDescription: 'Upload was successful',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
