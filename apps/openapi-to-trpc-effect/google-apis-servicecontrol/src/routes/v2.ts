import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttributeContextSchema,
  CheckResponseSchema,
  ReportResponseSchema,
  ResourceInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ServicesServiceNameCheck: t.procedure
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
          serviceName: Schema.String,
          attributes: Schema.optionalKey(
            AttributeContextSchema.annotate({
              description:
                'Describes attributes about the operation being executed by the service.',
            }),
          ),
          flags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Contains a comma-separated list of flags.',
            }),
          ),
          resources: Schema.optionalKey(
            Schema.Array(ResourceInfoSchema).annotate({
              description: 'Describes the resources and the policies applied to each resource.',
            }),
          ),
          serviceConfigId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ServicesServiceNameReport: t.procedure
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
          serviceName: Schema.String,
          operations: Schema.optionalKey(
            Schema.Array(AttributeContextSchema).annotate({
              description:
                'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
            }),
          ),
          serviceConfigId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
