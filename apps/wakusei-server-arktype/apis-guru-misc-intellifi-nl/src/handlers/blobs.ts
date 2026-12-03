import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'hash?': type('string'),
      'blob_key?': type('string'),
      'content_type?': type('string'),
      'filename?': type('string'),
      'time_last_accessed?': type('string'),
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(BlobSchema).array() })))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string'), filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlobsIdUpload = os
  .route({
    method: 'POST',
    path: '/blobs/{id}/upload',
    tags: ['blobs'],
    summary: 'Create binary large object (blob)',
    successDescription: 'Upload was successful',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
