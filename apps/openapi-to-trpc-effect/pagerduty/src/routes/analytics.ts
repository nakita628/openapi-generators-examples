import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AnalyticsIncidentMetricsEscalationPolicySchema,
  AnalyticsIncidentMetricsSchema,
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsRawIncidentResponsesSchema,
  AnalyticsRawIncidentSchema,
  AnalyticsRawResponderIncidentsSchema,
  AnalyticsRawUserSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsResponderMetricsSchema,
  AnalyticsUserFilterSchema,
  AnalyticsUserMetricsSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  postAnalyticsMetricsIncidentsAll: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  mean_assignment_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                    }),
                  ),
                  mean_engaged_seconds: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                    }),
                  ),
                  mean_engaged_user_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                    }),
                  ),
                  mean_seconds_to_engage: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                    }),
                  ),
                  mean_seconds_to_first_ack: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean time between the start of an incident, and the first responder to acknowledge.',
                    }),
                  ),
                  mean_seconds_to_mobilize: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                    }),
                  ),
                  mean_seconds_to_resolve: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean time from when an incident was triggered until it was resolved.',
                    }),
                  ),
                  mean_user_defined_engaged_seconds: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                    }),
                  ),
                  p50_seconds_to_first_ack: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Median time between the start of an incident, and the first responder to acknowledge.',
                    }),
                  ),
                  p50_seconds_to_resolve: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Median time from when an incident was triggered until it was resolved.',
                    }),
                  ),
                  p75_seconds_to_first_ack: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                    }),
                  ),
                  p75_seconds_to_resolve: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '75th percentile for the time when an incident was triggered until it was resolved.',
                    }),
                  ),
                  p90_seconds_to_first_ack: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                    }),
                  ),
                  p90_seconds_to_resolve: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '90th percentile for the time when an incident was triggered until it was resolved.',
                    }),
                  ),
                  p95_seconds_to_first_ack: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                    }),
                  ),
                  p95_seconds_to_resolve: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '95th percentile for the time when an incident was triggered until it was resolved.',
                    }),
                  ),
                  range_start: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                    }),
                  ),
                  service_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                    }),
                  ),
                  service_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                    }),
                  ),
                  team_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                    }),
                  ),
                  team_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                    }),
                  ),
                  total_business_hour_interruptions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                    }),
                  ),
                  total_engaged_seconds: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                    }),
                  ),
                  total_escalation_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                    }),
                  ),
                  total_incident_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total number of incidents that were created.',
                    }),
                  ),
                  total_incidents_acknowledged: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                    }),
                  ),
                  total_incidents_auto_resolved: Schema.optionalKey(
                    Schema.Unknown.annotate({
                      description:
                        'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
                    }),
                  ),
                  total_incidents_manual_escalated: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total count of incidents that were manually escalated.',
                    }),
                  ),
                  total_incidents_reassigned: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total count of incidents that were reassigned.',
                    }),
                  ),
                  total_incidents_timeout_escalated: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total count of incidents that were escalated due to timeouts.',
                    }),
                  ),
                  total_interruptions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of unique interruptions.',
                    }),
                  ),
                  total_notifications: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total count of incident notifications sent via email, SMS, phone call and push.',
                    }),
                  ),
                  total_off_hour_interruptions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                    }),
                  ),
                  total_sleep_hour_interruptions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                    }),
                  ),
                  total_snoozed_seconds: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of seconds incidents were snoozed.',
                    }),
                  ),
                  total_user_defined_engaged_seconds: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                    }),
                  ),
                  up_time_pct: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                    }),
                  ),
                }),
              ),
            ),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsEscalationPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsIncidentMetricsEscalationPolicySchema)),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsEscalationPoliciesAll: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsIncidentMetricsEscalationPolicySchema)),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsServices: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsIncidentMetricsSchema)),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsServicesAll: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsIncidentMetricsSchema)),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsTeams: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsIncidentMetricsSchema)),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsTeamsAll: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsModelSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsIncidentMetricsSchema)),
          })
          const M1 = AnalyticsModelSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsPdAdvanceUsageFeatures: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsPdAdvanceUsageFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  feature_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Which feature of PD Advance was used.',
                    }),
                  ),
                  total_credits_used: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'How many credits were used by this feature.',
                    }),
                  ),
                  total_use_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'How many times this feature was used.',
                    }),
                  ),
                  total_proactive_credits_used: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'How many of the credits used were initiated by PD Advance rather than a user.',
                    }),
                  ),
                  total_proactive_use_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'How many times this feature was initiated by PD Advance rather than a user.',
                    }),
                  ),
                }),
              ),
            ),
          })
          const M1 = AnalyticsPdAdvanceUsageFilterSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsRespondersAll: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsResponderFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsResponderMetricsSchema)),
          })
          const M1 = AnalyticsResponderFilterSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsRespondersTeams: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsResponderFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            data: Schema.optionalKey(Schema.Array(AnalyticsResponderMetricsSchema)),
          })
          const M1 = AnalyticsResponderFilterSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsUsersAll: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsUserFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AnalyticsUserMetricsSchema)),
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The start of the date range used for filtering' }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The end of the date range used for filtering' }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The team IDs used for filtering',
                }),
              ),
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone used for the results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRawIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                  jsonSchemaExamples: ['2023-05-01T00:00:00-04:00'],
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  jsonSchemaExamples: ['2023-06-01T00:00:00-04:00'],
                }),
              ),
              updated_after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
                }),
              ),
              urgency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  jsonSchemaExamples: ['high'],
                }),
              ),
              major: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  jsonSchemaExamples: [true],
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
                }),
              ),
              service_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of service IDs. Only results related to these services will be returned.',
                  jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
                }),
              ),
              priority_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_ids filter applied to the results.',
                  jsonSchemaExamples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
                }),
              ),
              priority_names: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_names filter applied to the results.',
                  jsonSchemaExamples: [['P1', 'P2', 'P3']],
                }),
              ),
              incident_type_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  jsonSchemaExamples: [['PIJ90N7', 'PKL73Z2']],
                }),
              ),
            }).annotate({
              description:
                'Filters the result, only show incidents that match the conditions passed in the filter.',
            }),
          ),
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should follow',
            }),
          ),
          ending_before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should precede',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literals(['created_at', 'seconds_to_resolve']).annotate({
              description: "The column to use for ordering the results. Defaults to 'created_at'.",
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
              jsonSchemaExamples: [20],
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone to use for the results.',
              jsonSchemaExamples: ['Etc/UTC'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.String.annotate({
            description: 'Cursor to identify the first object in the response.',
          }),
          last: Schema.String.annotate({
            description: 'Cursor to identify the last object in the response.',
          }),
          limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of results to include in the batch.',
          }),
          more: Schema.Boolean.annotate({
            description: 'Indicates if there are more resources available than were returned.',
          }),
          order: Schema.Literals(['asc', 'desc']).annotate({
            description:
              'The order in which the results were sorted;  asc for ascending, desc for descending.',
          }),
          order_by: Schema.Literals(['created_at', 'seconds_to_resolve', 'updated_at']).annotate({
            description: 'The column that was used for ordering the results.',
          }),
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The lower boundary for the created_at range filter applied to the results.',
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The upper boundary for the created_at range filter applied to the results.',
                }),
              ),
              urgency: Schema.optionalKey(
                Schema.Literals(['high', 'low']).annotate({
                  description: 'The urgency filter applied to the results.',
                }),
              ),
              major: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The team_ids filter applied to the results.',
                }),
              ),
              service_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The service_ids filter applied to the results.',
                }),
              ),
              priority_ids: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(5))
                  .annotate({ description: 'The priority_ids filter applied to the results.' }),
              ),
              priority_names: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(5))
                  .annotate({ description: 'The priority_names filter applied to the results.' }),
              ),
              incident_type_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The incident_type_ids filter applied to the results.',
                }),
              ),
            }).annotate({
              description: 'A collection of filters that were applied to the results.',
            }),
          ),
          time_zone: Schema.String.annotate({
            description: 'The time zone that the results are in.',
          }),
          data: Schema.Array(AnalyticsRawIncidentSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRawIncidentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnalyticsRawIncidentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRawIncidentsIdResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
              jsonSchemaExamples: [20],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literal('requested_at').annotate({
              description: 'The column to use for ordering the results.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone to use for the results.',
              jsonSchemaExamples: ['Etc/UTC'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Incident ID passed into the request.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to include in the batch.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which the results were sorted; asc for ascending, desc for descending.',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literal('requested_at').annotate({
              description: 'The column that was used for ordering the results.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone that the results are in.' }),
          ),
          responses: Schema.optionalKey(Schema.Array(AnalyticsRawIncidentResponsesSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRawRespondersResponderIdIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          responder_id: Schema.String,
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                  jsonSchemaExamples: ['2023-05-01T00:00:00-04:00'],
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  jsonSchemaExamples: ['2023-06-01T00:00:00-04:00'],
                }),
              ),
              urgency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  jsonSchemaExamples: ['high'],
                }),
              ),
              major: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  jsonSchemaExamples: [true],
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
                }),
              ),
              service_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of service IDs. Only results related to these services will be returned.',
                  jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
                }),
              ),
              priority_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_ids filter applied to the results.',
                  jsonSchemaExamples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
                }),
              ),
              priority_names: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_names filter applied to the results.',
                  jsonSchemaExamples: [['P1', 'P2', 'P3']],
                }),
              ),
              incident_type_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  jsonSchemaExamples: [['PIJ90N7', 'PKL73Z2']],
                }),
              ),
            }).annotate({
              description:
                'Filters the result, only show incidents that match the conditions passed in the filter.',
            }),
          ),
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should follow',
            }),
          ),
          ending_before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should precede',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literal('incident_created_at').annotate({
              description:
                'The column to use for ordering the results. Defaults to `incident_created_at`.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
              jsonSchemaExamples: [20],
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone to use for the results.',
              jsonSchemaExamples: ['Etc/UTC'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor to identify the first object in the response.',
            }),
          ),
          last: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor to identify the last object in the response.',
            }),
          ),
          responder_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Responder ID passed into the request.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to include in the batch.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which the results were sorted; asc for ascending, desc for descending.',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literal('incident_created_at').annotate({
              description: 'The column that was used for ordering the results.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone that the results are in.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The lower boundary for the created_at range filter applied to the results.',
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The upper boundary for the created_at range filter applied to the results.',
                }),
              ),
              urgency: Schema.optionalKey(
                Schema.Literals(['high', 'low']).annotate({
                  description: 'The urgency filter applied to the results.',
                }),
              ),
              major: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The team_ids filter applied to the results.',
                }),
              ),
              service_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The service_ids filter applied to the results.',
                }),
              ),
              priority_ids: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(5))
                  .annotate({ description: 'The priority_ids filter applied to the results.' }),
              ),
              priority_names: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(5))
                  .annotate({ description: 'The priority_names filter applied to the results.' }),
              ),
              incident_type_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The incident_type_ids filter applied to the results.',
                }),
              ),
            }).annotate({
              description: 'A collection of filters that were applied to the results.',
            }),
          ),
          data: Schema.optionalKey(Schema.Array(AnalyticsRawResponderIncidentsSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRawUsers: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsUserFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor to identify the first object in the response.',
            }),
          ),
          last: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor to identify the last object in the response.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to include in the batch.',
            }),
          ),
          more: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if there are more resources available than were returned.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which the results were sorted; asc for ascending, desc for descending.',
            }),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))).annotate(
            { description: 'The column that was used for ordering the results.' },
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The lower boundary for the created_at range filter applied to the results.',
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The upper boundary for the created_at range filter applied to the results.',
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The team_ids filter applied to the results.',
                }),
              ),
              roles: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The roles filter applied to the results.',
                }),
              ),
            }).annotate({
              description: 'A collection of filters that were applied to the results.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone that the results are in.' }),
          ),
          data: Schema.optionalKey(Schema.Array(AnalyticsRawUserSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
