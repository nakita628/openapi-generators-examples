import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MonitorCheckDetailResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCreateRequestSchema,
  MonitorListResponseSchema,
  MonitorNotificationSchema,
  MonitorResponseSchema,
  MonitorRunResponseSchema,
  MonitorScheduleSchema,
  MonitorTargetSchema,
  MonitorWebhookSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const monitorRouter = t.router({
  getMonitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(MonitorCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(MonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(MonitorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorMonitorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorMonitorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitorId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          schedule: Schema.optionalKey(MonitorScheduleSchema),
          webhook: Schema.optionalKey(MonitorWebhookSchema),
          notification: Schema.optionalKey(MonitorNotificationSchema),
          targets: Schema.optionalKey(
            Schema.Array(MonitorTargetSchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
          ),
          retentionDays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ),
          goal: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({
              description:
                'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
            }),
          ),
          judgeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
            }),
          ),
          status: Schema.optionalKey(Schema.Literals(['active', 'paused'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorMonitorIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(MonitorRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorIdChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitorId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'queued',
              'running',
              'completed',
              'failed',
              'partial',
              'skipped_overlap',
              'skipped_no_credits',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorCheckListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorIdChecksCheckId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitorId: Schema.String.check(Schema.isUUID()),
          checkId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          skip: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['same', 'new', 'changed', 'removed', 'error']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorCheckDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
