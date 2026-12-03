import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        serviceName: z.string(),
        attributes: AttributeContextSchema.meta({
          description: 'Describes attributes about the operation being executed by the service.',
        }).exactOptional(),
        flags: z
          .string()
          .meta({ description: 'Optional. Contains a comma-separated list of flags.' })
          .exactOptional(),
        resources: z
          .array(ResourceInfoSchema)
          .meta({
            description: 'Describes the resources and the policies applied to each resource.',
          })
          .exactOptional(),
        serviceConfigId: z
          .string()
          .meta({
            description:
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
          })
          .exactOptional(),
      }),
    )
    .output(CheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ServicesServiceNameReport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        serviceName: z.string(),
        operations: z
          .array(AttributeContextSchema)
          .meta({
            description:
              'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
          })
          .exactOptional(),
        serviceConfigId: z
          .string()
          .meta({
            description:
              "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
          })
          .exactOptional(),
      }),
    )
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
