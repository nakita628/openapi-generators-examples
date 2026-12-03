import { os } from '@orpc/server'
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

export const getAlarmModels = os
  .route({
    method: 'GET',
    path: '/alarm-models',
    description:
      'Lists the alarm models that you created. The operation returns only the metadata associated with each alarm model.',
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
    }),
  )
  .output(ListAlarmModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlarmModels = os
  .route({
    method: 'POST',
    path: '/alarm-models',
    description:
      'Creates an alarm model to monitor an AWS IoT Events input attribute. You can use the alarm to get notified when the value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/create-alarms.html">Create an alarm model</a> in the <i>AWS IoT Events Developer Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlarmModelsAlarmModelName = os
  .route({
    method: 'GET',
    path: '/alarm-models/{alarmModelName}',
    description:
      "Retrieves information about an alarm model. If you don't specify a value for the <code>alarmModelVersion</code> parameter, the latest version is returned.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlarmModelsAlarmModelName = os
  .route({
    method: 'POST',
    path: '/alarm-models/{alarmModelName}',
    description:
      'Updates an alarm model. Any alarms that were created based on the previous version are deleted and then created again as new data arrives.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlarmModelsAlarmModelName = os
  .route({
    method: 'DELETE',
    path: '/alarm-models/{alarmModelName}',
    description:
      "Deletes an alarm model. Any alarm instances that were created based on this alarm model are also deleted. This action can't be undone.",
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlarmModelsAlarmModelNameVersions = os
  .route({
    method: 'GET',
    path: '/alarm-models/{alarmModelName}/versions',
    description:
      'Lists all the versions of an alarm model. The operation returns only the metadata associated with each alarm model version.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alarmModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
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
  .output(ListAlarmModelVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
