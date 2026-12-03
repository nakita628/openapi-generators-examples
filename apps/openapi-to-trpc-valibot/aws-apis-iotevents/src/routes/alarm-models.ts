import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcknowledgeFlowSchema,
  AlarmActionsSchema,
  CreateAlarmModelResponseSchema,
  DeleteAlarmModelResponseSchema,
  DescribeAlarmModelResponseSchema,
  InitializationConfigurationSchema,
  ListAlarmModelVersionsResponseSchema,
  ListAlarmModelsResponseSchema,
  NotificationActionsSchema,
  SimpleRuleSchema,
  TagSchema,
  UpdateAlarmModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const alarmModelsRouter = t.router({
  getAlarmModels: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListAlarmModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmModels: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          ),
        ),
        alarmModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A description that tells you what the alarm model detects.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('A non-negative integer that reflects the severity level of the alarm.'),
          ),
        ),
        alarmRule: v.pipe(
          v.partial(
            v.object({
              simpleRule: v.intersect([
                SimpleRuleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A rule that compares an input property value to a threshold value with a comparison operator.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Defines when your alarm is invoked.'),
        ),
        alarmNotification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                notificationActions: v.intersect([
                  NotificationActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more notification actions.'),
          ),
        ),
        alarmEventActions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                alarmActions: v.intersect([
                  AlarmActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more alarm actions.'),
          ),
        ),
        alarmCapabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                initializationConfiguration: v.intersect([
                  InitializationConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
                acknowledgeFlow: v.intersect([
                  AcknowledgeFlowSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies whether to get notified for alarm state changes.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains the configuration information of alarm state changes.'),
          ),
        ),
      }),
    )
    .output(CreateAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmModelsAlarmModelName: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        version: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
      }),
    )
    .output(DescribeAlarmModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmModelsAlarmModelName: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        alarmModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The description of the alarm model.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('A non-negative integer that reflects the severity level of the alarm.'),
          ),
        ),
        alarmRule: v.pipe(
          v.partial(
            v.object({
              simpleRule: v.intersect([
                SimpleRuleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A rule that compares an input property value to a threshold value with a comparison operator.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Defines when your alarm is invoked.'),
        ),
        alarmNotification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                notificationActions: v.intersect([
                  NotificationActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more notification actions.'),
          ),
        ),
        alarmEventActions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                alarmActions: v.intersect([
                  AlarmActionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about one or more alarm actions.'),
          ),
        ),
        alarmCapabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                initializationConfiguration: v.intersect([
                  InitializationConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                    ),
                  ),
                ]),
                acknowledgeFlow: v.intersect([
                  AcknowledgeFlowSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies whether to get notified for alarm state changes.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains the configuration information of alarm state changes.'),
          ),
        ),
      }),
    )
    .output(UpdateAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlarmModelsAlarmModelName: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmModelsAlarmModelNameVersions: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListAlarmModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
