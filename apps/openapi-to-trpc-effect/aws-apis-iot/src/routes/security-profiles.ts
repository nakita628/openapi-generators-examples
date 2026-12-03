import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          securityProfileTargetArn: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachSecurityProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          securityProfileTargetArn: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DetachSecurityProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSecurityProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesSecurityProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          securityProfileDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\p{Graph}\x20]*/u),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'A description of the security profile.' }),
          ),
          behaviors: Schema.optionalKey(
            Schema.Array(BehaviorSchema)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
              }),
          ),
          alertTargets: Schema.optionalKey(
            Schema.Record(Schema.String, AlertTargetSchema).annotate({
              description:
                'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
            }),
          ),
          additionalMetricsToRetain: Schema.optionalKey(
            Schema.Array(BehaviorMetricSchema).annotate({
              description:
                "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
            }),
          ),
          additionalMetricsToRetainV2: Schema.optionalKey(
            Schema.Array(MetricToRetainSchema).annotate({
              description:
                "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: 'Metadata that can be used to manage the security profile.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSecurityProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          expectedVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSecurityProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityProfilesSecurityProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          expectedVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          securityProfileDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\p{Graph}\x20]*/u),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'A description of the security profile.' }),
          ),
          behaviors: Schema.optionalKey(
            Schema.Array(BehaviorSchema)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
              }),
          ),
          alertTargets: Schema.optionalKey(
            Schema.Record(Schema.String, AlertTargetSchema).annotate({
              description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
            }),
          ),
          additionalMetricsToRetain: Schema.optionalKey(
            Schema.Array(BehaviorMetricSchema).annotate({
              description:
                "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
            }),
          ),
          additionalMetricsToRetainV2: Schema.optionalKey(
            Schema.Array(MetricToRetainSchema).annotate({
              description:
                "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
            }),
          ),
          deleteBehaviors: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
            }),
          ),
          deleteAlertTargets: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
            }),
          ),
          deleteAdditionalMetricsToRetain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSecurityProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          dimensionName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          metricName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSecurityProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileNameTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTargetsForSecurityProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
