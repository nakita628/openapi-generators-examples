import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      securityProfileTargetArn: v.string(),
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      securityProfileTargetArn: v.string(),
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      securityProfileDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
          v.description('A description of the security profile.'),
        ),
      ),
      behaviors: v.optional(
        v.pipe(
          v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
          v.description(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
        ),
      ),
      alertTargets: v.optional(
        v.pipe(
          v.record(v.string(), AlertTargetSchema),
          v.description(
            'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
          ),
        ),
      ),
      additionalMetricsToRetain: v.optional(
        v.pipe(
          v.array(BehaviorMetricSchema),
          v.description(
            "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          ),
        ),
      ),
      additionalMetricsToRetainV2: v.optional(
        v.pipe(
          v.array(MetricToRetainSchema),
          v.description(
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata that can be used to manage the security profile.'),
        ),
      ),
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      securityProfileDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
          v.description('A description of the security profile.'),
        ),
      ),
      behaviors: v.optional(
        v.pipe(
          v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
          v.description(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
        ),
      ),
      alertTargets: v.optional(
        v.pipe(
          v.record(v.string(), AlertTargetSchema),
          v.description('Where the alerts are sent. (Alerts are always sent to the console.)'),
        ),
      ),
      additionalMetricsToRetain: v.optional(
        v.pipe(
          v.array(BehaviorMetricSchema),
          v.description(
            "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          ),
        ),
      ),
      additionalMetricsToRetainV2: v.optional(
        v.pipe(
          v.array(MetricToRetainSchema),
          v.description(
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          ),
        ),
      ),
      deleteBehaviors: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
          ),
        ),
      ),
      deleteAlertTargets: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
          ),
        ),
      ),
      deleteAdditionalMetricsToRetain: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
          ),
        ),
      ),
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      dimensionName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      metricName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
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
    v.object({
      securityProfileName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListTargetsForSecurityProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
