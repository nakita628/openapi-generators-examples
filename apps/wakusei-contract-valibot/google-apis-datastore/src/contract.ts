import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleDatastoreAdminV1beta1EntityFilterSchema,
  GoogleLongrunningOperationSchema,
} from './components'

export const contract = {
  postV1beta1ProjectsProjectIdExport: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}:export',
      tags: ['projects'],
      description:
        'Exports a copy of all or a subset of entities from Google Cloud Datastore to another storage system, such as Google Cloud Storage. Recent updates to entities may not be reflected in the export. The export occurs in the background and its progress can be monitored and managed via the Operation resource that is created. The output of an export may only be used once the associated operation is done. If an export operation is cancelled before completion it may leave partial data behind in Google Cloud Storage.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        entityFilter: v.optional(GoogleDatastoreAdminV1beta1EntityFilterSchema),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Client-assigned labels.')),
        ),
        outputUrlPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Location for the export metadata and data files. The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So output_url_prefix should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Cloud Storage bucket and `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace). For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). The resulting files will be nested deeper than the specified URL prefix. The final output URL will be provided in the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field. That value should be used for subsequent ImportEntities operations. By nesting the data files deeper, the same Cloud Storage bucket can be used in multiple ExportEntities operations without conflict.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1beta1ProjectsProjectIdImport: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}:import',
      tags: ['projects'],
      description:
        'Imports entities into Google Cloud Datastore. Existing entities with the same key are overwritten. The import occurs in the background and its progress can be monitored and managed via the Operation resource that is created. If an ImportEntities operation is cancelled, it is possible that a subset of the data has already been imported to Cloud Datastore.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        entityFilter: v.optional(GoogleDatastoreAdminV1beta1EntityFilterSchema),
        inputUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So input_url should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]/OVERALL_EXPORT_METADATA_FILE`, where `BUCKET_NAME` is the name of the Cloud Storage bucket, `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace), and `OVERALL_EXPORT_METADATA_FILE` is the metadata file written by the ExportEntities operation. For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). For more information, see google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Client-assigned labels.')),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
}
