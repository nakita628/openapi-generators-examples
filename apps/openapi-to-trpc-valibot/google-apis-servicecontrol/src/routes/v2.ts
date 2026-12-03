import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        attributes: v.optional(
          v.pipe(
            AttributeContextSchema,
            v.description(
              'Describes attributes about the operation being executed by the service.',
            ),
          ),
        ),
        flags: v.optional(
          v.pipe(v.string(), v.description('Optional. Contains a comma-separated list of flags.')),
        ),
        resources: v.optional(
          v.pipe(
            v.array(ResourceInfoSchema),
            v.description('Describes the resources and the policies applied to each resource.'),
          ),
        ),
        serviceConfigId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
            ),
          ),
        ),
      }),
    )
    .output(CheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ServicesServiceNameReport: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        serviceName: v.string(),
        operations: v.optional(
          v.pipe(
            v.array(AttributeContextSchema),
            v.description(
              'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
            ),
          ),
        ),
        serviceConfigId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
            ),
          ),
        ),
      }),
    )
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
