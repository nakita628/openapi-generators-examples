import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DownloadModelResponseSchema,
  EmptySchema,
  ListModelsResponseSchema,
  ModelStateSchema,
  OperationSchema,
  TfLiteModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta2Router = t.router({
  getV1beta2Name: t.procedure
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
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta2Name: t.procedure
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
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta2Name: t.procedure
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
          updateMask: Schema.optionalKey(Schema.String),
          activeOperations: Schema.optionalKey(
            Schema.Array(OperationSchema).annotate({
              description:
                'Output only. Lists operation ids associated with this model whose status is NOT done.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when this model was created in Firebase ML.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
              readOnly: true,
            }),
          ),
          modelHash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The model_hash will change if a new file is available for download.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            ModelStateSchema.annotate({
              description:
                'State common to all model types. Includes publishing and validation information.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'User defined tags which can be used to group/filter models during listing',
            }),
          ),
          tfliteModel: Schema.optionalKey(
            TfLiteModelSchema.annotate({ description: 'A TFLite Model' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when this model was updated in Firebase ML.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2NameDownload: t.procedure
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
    .output(Schema.toStandardSchemaV1(DownloadModelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2ParentModels: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2ParentModels: t.procedure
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
          activeOperations: Schema.optionalKey(
            Schema.Array(OperationSchema).annotate({
              description:
                'Output only. Lists operation ids associated with this model whose status is NOT done.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when this model was created in Firebase ML.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
              readOnly: true,
            }),
          ),
          modelHash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The model_hash will change if a new file is available for download.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The resource name of the Model. Model names have the form `projects/{project_id}/models/{model_id}` The name is ignored when creating a model.',
            }),
          ),
          state: Schema.optionalKey(
            ModelStateSchema.annotate({
              description:
                'State common to all model types. Includes publishing and validation information.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'User defined tags which can be used to group/filter models during listing',
            }),
          ),
          tfliteModel: Schema.optionalKey(
            TfLiteModelSchema.annotate({ description: 'A TFLite Model' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when this model was updated in Firebase ML.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
