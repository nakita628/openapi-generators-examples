import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const securityProfilesRouter = t.router({
  putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesSecurityProfileName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileName: t.procedure
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DeleteSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityProfilesSecurityProfileName: t.procedure
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          dimensionName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          metricName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    )
    .output(ListSecurityProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileNameTargets: t.procedure
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListTargetsForSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
