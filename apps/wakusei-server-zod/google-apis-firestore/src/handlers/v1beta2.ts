import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  GoogleFirestoreAdminV1beta2IndexConfigSchema,
  GoogleFirestoreAdminV1beta2IndexSchema,
  GoogleFirestoreAdminV1beta2ListFieldsResponseSchema,
  GoogleFirestoreAdminV1beta2ListIndexesResponseSchema,
  GoogleLongrunningOperationSchema,
} from '../components'

export const getV1beta2Name = os
  .route({
    method: 'GET',
    path: '/v1beta2/{name}',
    tags: ['projects'],
    description: 'Gets a composite index.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GoogleFirestoreAdminV1beta2IndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta2Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta2/{name}',
    tags: ['projects'],
    description: 'Deletes a composite index.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta2Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta2/{name}',
    tags: ['projects'],
    description:
      'Updates a field configuration. Currently, field updates apply only to single field index configuration. However, calls to FirestoreAdmin.UpdateField should provide a field mask to avoid changing any configuration that the caller isn\'t aware of. The field mask should be specified as: `{ paths: "index_config" }`. This call returns a google.longrunning.Operation which may be used to track the status of the field update. The metadata for the operation will be the type FieldOperationMetadata. To configure the default field settings for the database, use the special `Field` with resource name: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*`.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      indexConfig: GoogleFirestoreAdminV1beta2IndexConfigSchema.exactOptional(),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta2NameExportDocuments = os
  .route({
    method: 'POST',
    path: '/v1beta2/{name}:exportDocuments',
    tags: ['projects'],
    description:
      'Exports a copy of all or a subset of documents from Google Cloud Firestore to another storage system, such as Google Cloud Storage. Recent updates to documents may not be reflected in the export. The export occurs in the background and its progress can be monitored and managed via the Operation resource that is created. The output of an export may only be used once the associated operation is done. If an export operation is cancelled before completion it may leave partial data behind in Google Cloud Storage.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      collectionIds: z
        .array(z.string())
        .meta({ description: 'Which collection ids to export. Unspecified means all collections.' })
        .exactOptional(),
      outputUriPrefix: z
        .string()
        .meta({
          description:
            'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta2NameImportDocuments = os
  .route({
    method: 'POST',
    path: '/v1beta2/{name}:importDocuments',
    tags: ['projects'],
    description:
      'Imports documents into Google Cloud Firestore. Existing documents with the same name are overwritten. The import occurs in the background and its progress can be monitored and managed via the Operation resource that is created. If an ImportDocuments operation is cancelled, it is possible that a subset of the data has already been imported to Cloud Firestore.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      collectionIds: z
        .array(z.string())
        .meta({
          description:
            'Which collection ids to import. Unspecified means all collections included in the import.',
        })
        .exactOptional(),
      inputUriPrefix: z
        .string()
        .meta({
          description:
            'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta2ParentFields = os
  .route({
    method: 'GET',
    path: '/v1beta2/{parent}/fields',
    tags: ['projects'],
    description:
      'Lists the field configuration and metadata for this database. Currently, FirestoreAdmin.ListFields only supports listing fields that have been explicitly overridden. To issue this query, call FirestoreAdmin.ListFields with the filter set to `indexConfig.usesAncestorConfig:false`.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleFirestoreAdminV1beta2ListFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta2ParentIndexes = os
  .route({
    method: 'GET',
    path: '/v1beta2/{parent}/indexes',
    tags: ['projects'],
    description: 'Lists composite indexes.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleFirestoreAdminV1beta2ListIndexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta2ParentIndexes = os
  .route({
    method: 'POST',
    path: '/v1beta2/{parent}/indexes',
    tags: ['projects'],
    description:
      'Creates a composite index. This returns a google.longrunning.Operation which may be used to track the status of the creation. The metadata for the operation will be the type IndexOperationMetadata.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
        })
        .exactOptional(),
      queryScope: z
        .enum(['QUERY_SCOPE_UNSPECIFIED', 'COLLECTION', 'COLLECTION_GROUP'])
        .meta({
          description:
            'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'NEEDS_REPAIR'])
        .meta({ description: 'Output only. The serving state of the index.' })
        .exactOptional(),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
