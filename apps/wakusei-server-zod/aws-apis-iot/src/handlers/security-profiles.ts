import { os } from '@orpc/server'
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

export const putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn = os
  .route({
    method: 'PUT',
    path: '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
    description:
      '<p>Associates a Device Defender security profile with a thing group or this account. Each thing group or account can have up to five security profiles associated with it.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn = os
  .route({
    method: 'DELETE',
    path: '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
    description:
      '<p>Disassociates a Device Defender security profile from a thing group or from this account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfilesSecurityProfileName = os
  .route({
    method: 'GET',
    path: '/security-profiles/{securityProfileName}',
    description:
      '<p>Gets information about a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfilesSecurityProfileName = os
  .route({
    method: 'POST',
    path: '/security-profiles/{securityProfileName}',
    description:
      '<p>Creates a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityProfilesSecurityProfileName = os
  .route({
    method: 'DELETE',
    path: '/security-profiles/{securityProfileName}',
    description:
      '<p>Deletes a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      expectedVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DeleteSecurityProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityProfilesSecurityProfileName = os
  .route({
    method: 'PATCH',
    path: '/security-profiles/{securityProfileName}',
    description:
      '<p>Updates a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      expectedVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfiles = os
  .route({
    method: 'GET',
    path: '/security-profiles',
    description:
      '<p>Lists the Device Defender security profiles you\'ve created. You can filter security profiles by dimension or custom metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSecurityProfiles</a> action.</p> <note> <p> <code>dimensionName</code> and <code>metricName</code> cannot be used in the same request.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfilesSecurityProfileNameTargets = os
  .route({
    method: 'GET',
    path: '/security-profiles/{securityProfileName}/targets',
    description:
      '<p>Lists the targets (thing groups) associated with a given Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTargetsForSecurityProfile</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListTargetsForSecurityProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
