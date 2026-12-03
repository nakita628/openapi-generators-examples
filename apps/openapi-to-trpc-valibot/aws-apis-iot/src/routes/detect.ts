import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BehaviorNameSchema,
  CancelDetectMitigationActionsTaskResponseSchema,
  DescribeDetectMitigationActionsTaskResponseSchema,
  ListDetectMitigationActionsExecutionsResponseSchema,
  ListDetectMitigationActionsTasksResponseSchema,
  MitigationActionNameSchema,
  SecurityProfileNameSchema,
  StartDetectMitigationActionsTaskResponseSchema,
  TargetViolationIdsForDetectMitigationActionsSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const detectRouter = t.router({
  putDetectMitigationactionsTasksTaskIdCancel: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(CancelDetectMitigationActionsTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectMitigationactionsTasksTaskId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeDetectMitigationActionsTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDetectMitigationactionsTasksTaskId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              violationIds: v.intersect([
                TargetViolationIdsForDetectMitigationActionsSchema,
                v.pipe(v.any(), v.description(' The unique identifiers of the violations. ')),
              ]),
              securityProfileName: v.intersect([
                SecurityProfileNameSchema,
                v.pipe(v.any(), v.description(' The name of the security profile. ')),
              ]),
              behaviorName: v.intersect([
                BehaviorNameSchema,
                v.pipe(v.any(), v.description(' The name of the behavior. ')),
              ]),
            }),
          ),
          v.description(' The target of a mitigation action task. '),
        ),
        actions: v.pipe(
          v.pipe(v.array(MitigationActionNameSchema), v.minLength(1), v.maxLength(5)),
          v.description(' The actions to be performed when a device has unexpected behavior. '),
        ),
        violationEventOccurrenceRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                startTime: v.intersect([
                  TimestampSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The start date and time of a time period in which violation events occurred. ',
                    ),
                  ),
                ]),
                endTime: v.intersect([
                  TimestampSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The end date and time of a time period in which violation events occurred. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Specifies the time period of which violation events occurred between. ',
            ),
          ),
        ),
        includeOnlyActiveViolations: v.optional(
          v.pipe(v.boolean(), v.description(' Specifies to list only active violations. ')),
        ),
        includeSuppressedAlerts: v.optional(
          v.pipe(v.boolean(), v.description(' Specifies to include suppressed alerts. ')),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          ),
        ),
      }),
    )
    .output(StartDetectMitigationActionsTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectMitigationactionsExecutions: t.procedure
    .input(
      v.partial(
        v.object({
          taskId: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          violationId: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9\-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          startTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListDetectMitigationActionsExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectMitigationactionsTasksStartTimeEndTime: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
        nextToken: v.optional(v.string()),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ListDetectMitigationActionsTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
