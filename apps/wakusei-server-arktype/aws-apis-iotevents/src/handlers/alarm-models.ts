import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
        ),
      'alarmModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A description that tells you what the alarm model detects.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
        ),
      'key?': type('string')
        .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
        ),
      'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'A non-negative integer that reflects the severity level of the alarm.',
      ),
      alarmRule: type({
        'simpleRule?': type(SimpleRuleSchema).and(
          type('unknown').describe(
            'A rule that compares an input property value to a threshold value with a comparison operator.',
          ),
        ),
      }).describe('Defines when your alarm is invoked.'),
      'alarmNotification?': type({
        'notificationActions?': type(NotificationActionsSchema).and(
          type('unknown').describe(
            'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
          ),
        ),
      }).describe('Contains information about one or more notification actions.'),
      'alarmEventActions?': type({
        'alarmActions?': type(AlarmActionsSchema).and(
          type('unknown').describe(
            'Specifies one or more supported actions to receive notifications when the alarm state changes.',
          ),
        ),
      }).describe('Contains information about one or more alarm actions.'),
      'alarmCapabilities?': type({
        'initializationConfiguration?': type(InitializationConfigurationSchema).and(
          type('unknown').describe(
            'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
          ),
        ),
        'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
          type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
        ),
      }).describe('Contains the configuration information of alarm state changes.'),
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'alarmModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The description of the alarm model.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'A non-negative integer that reflects the severity level of the alarm.',
      ),
      alarmRule: type({
        'simpleRule?': type(SimpleRuleSchema).and(
          type('unknown').describe(
            'A rule that compares an input property value to a threshold value with a comparison operator.',
          ),
        ),
      }).describe('Defines when your alarm is invoked.'),
      'alarmNotification?': type({
        'notificationActions?': type(NotificationActionsSchema).and(
          type('unknown').describe(
            'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
          ),
        ),
      }).describe('Contains information about one or more notification actions.'),
      'alarmEventActions?': type({
        'alarmActions?': type(AlarmActionsSchema).and(
          type('unknown').describe(
            'Specifies one or more supported actions to receive notifications when the alarm state changes.',
          ),
        ),
      }).describe('Contains information about one or more alarm actions.'),
      'alarmCapabilities?': type({
        'initializationConfiguration?': type(InitializationConfigurationSchema).and(
          type('unknown').describe(
            'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
          ),
        ),
        'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
          type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
        ),
      }).describe('Contains the configuration information of alarm state changes.'),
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListAlarmModelVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
