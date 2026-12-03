import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AlertTargetSchema,
  AttachSecurityProfileResponseSchema,
  BehaviorMetricSchema,
  BehaviorSchema,
  CreateSecurityProfileResponseSchema,
  DeleteSecurityProfileResponseSchema,
  DescribeSecurityProfileResponseSchema,
  DetachSecurityProfileResponseSchema,
  ListSecurityProfilesResponseSchema,
  ListTargetsForSecurityProfileResponseSchema,
  MetricToRetainSchema,
  TagSchema,
  UpdateSecurityProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const securityProfilesRouter = t.router({
  putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        securityProfileTargetArn: z.string(),
      }),
    )
    .output(AttachSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        securityProfileTargetArn: z.string(),
      }),
    )
    .output(DetachSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileName: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesSecurityProfileName: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        securityProfileDescription: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: 'A description of the security profile.' })
          .exactOptional(),
        behaviors: z
          .array(BehaviorSchema)
          .max(100)
          .meta({
            description:
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          })
          .exactOptional(),
        alertTargets: z
          .record(z.string(), AlertTargetSchema)
          .meta({
            description:
              'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
          })
          .exactOptional(),
        additionalMetricsToRetain: z
          .array(BehaviorMetricSchema)
          .meta({
            description:
              "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          })
          .exactOptional(),
        additionalMetricsToRetainV2: z
          .array(MetricToRetainSchema)
          .meta({
            description:
              "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the security profile.' })
          .exactOptional(),
      }),
    )
    .output(CreateSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileName: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z.int().exactOptional(),
      }),
    )
    .output(DeleteSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityProfilesSecurityProfileName: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z.int().exactOptional(),
        securityProfileDescription: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: 'A description of the security profile.' })
          .exactOptional(),
        behaviors: z
          .array(BehaviorSchema)
          .max(100)
          .meta({
            description:
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          })
          .exactOptional(),
        alertTargets: z
          .record(z.string(), AlertTargetSchema)
          .meta({
            description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
          })
          .exactOptional(),
        additionalMetricsToRetain: z
          .array(BehaviorMetricSchema)
          .meta({
            description:
              "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          })
          .exactOptional(),
        additionalMetricsToRetainV2: z
          .array(MetricToRetainSchema)
          .meta({
            description:
              "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          })
          .exactOptional(),
        deleteBehaviors: z
          .boolean()
          .meta({
            description:
              'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
          })
          .exactOptional(),
        deleteAlertTargets: z
          .boolean()
          .meta({
            description:
              'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
          })
          .exactOptional(),
        deleteAdditionalMetricsToRetain: z
          .boolean()
          .meta({
            description:
              'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfiles: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        dimensionName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(ListSecurityProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileNameTargets: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListTargetsForSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
