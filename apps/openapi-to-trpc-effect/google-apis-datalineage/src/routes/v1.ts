import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema,
  GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
  GoogleCloudDatacatalogLineageV1EventLinkSchema,
  GoogleCloudDatacatalogLineageV1LineageEventSchema,
  GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema,
  GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema,
  GoogleCloudDatacatalogLineageV1ListRunsResponseSchema,
  GoogleCloudDatacatalogLineageV1OriginSchema,
  GoogleCloudDatacatalogLineageV1ProcessSchema,
  GoogleCloudDatacatalogLineageV1RunSchema,
  GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1LineageEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          allowMissing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          allowMissing: Schema.optionalKey(Schema.Boolean),
          updateMask: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Optional. The attributes of the run. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the run). Up to 100 attributes are allowed.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 1024 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The timestamp of the end of the run.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The timestamp of the start of the run.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['UNKNOWN', 'STARTED', 'COMPLETED', 'FAILED', 'ABORTED']).annotate({
              description: 'Required. The state of the run.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1RunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentLineageEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLineageEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(GoogleCloudDatacatalogLineageV1EventLinkSchema).annotate({
              description:
                "Optional. List of source-target pairs. Can't contain more than 100 tuples.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. The resource name of the lineage event. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}/lineageEvents/{lineage_event}`. Can be specified or auto-assigned. {lineage_event} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1LineageEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProcesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentProcesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Optional. The attributes of the process. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the process). Up to 100 attributes are allowed.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 200 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. The resource name of the lineage process. Format: `projects/{project}/locations/{location}/processes/{process}`. Can be specified or auto-assigned. {process} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
            }),
          ),
          origin: Schema.optionalKey(
            GoogleCloudDatacatalogLineageV1OriginSchema.annotate({
              description: 'Optional. The origin of this process and its runs and lineage events.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1ProcessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1ListRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Optional. The attributes of the run. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the run). Up to 100 attributes are allowed.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 1024 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The timestamp of the end of the run.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. The resource name of the run. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}`. Can be specified or auto-assigned. {run} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The timestamp of the start of the run.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['UNKNOWN', 'STARTED', 'COMPLETED', 'FAILED', 'ABORTED']).annotate({
              description: 'Required. The state of the run.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1RunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentBatchSearchLinkProcesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          links: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Required. An array of links to check for their associated LineageProcesses. The maximum number of items in this array is 100. If the request contains more than 100 links, it returns the `INVALID_ARGUMENT` error. Format: `projects/{project}/locations/{location}/links/{link}`.',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of processes to return in a single page of the response. A page may contain fewer results than this value.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The page token received from a previous `BatchSearchLinkProcesses` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSearchLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Optional. The maximum number of links to return in a single page of the response. A page may contain fewer links than this value. If unspecified, at most 10 links are returned. Maximum value is 100; values greater than 100 are reduced to 100.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The page token received from a previous `SearchLinksRequest` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
            }),
          ),
          source: Schema.optionalKey(
            GoogleCloudDatacatalogLineageV1EntityReferenceSchema.annotate({
              description:
                'Optional. Send asset information in the **source** field to retrieve all links that lead from the specified asset to downstream assets.',
            }),
          ),
          target: Schema.optionalKey(
            GoogleCloudDatacatalogLineageV1EntityReferenceSchema.annotate({
              description:
                'Optional. Send asset information in the **target** field to retrieve all links that lead from upstream assets to the specified asset.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
