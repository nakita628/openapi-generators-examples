import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListAlarmModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmModels: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128)
          .meta({
            description:
              "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          }),
        alarmModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'A description that tells you what the alarm model detects.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          })
          .exactOptional(),
        key: z
          .string()
          .regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          })
          .exactOptional(),
        severity: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          })
          .exactOptional(),
        alarmRule: z
          .object({
            simpleRule: z
              .intersection(
                SimpleRuleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A rule that compares an input property value to a threshold value with a comparison operator.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Defines when your alarm is invoked.' }),
        alarmNotification: z
          .object({
            notificationActions: z
              .intersection(
                NotificationActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more notification actions.' })
          .exactOptional(),
        alarmEventActions: z
          .object({
            alarmActions: z
              .intersection(
                AlarmActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more alarm actions.' })
          .exactOptional(),
        alarmCapabilities: z
          .object({
            initializationConfiguration: z
              .intersection(
                InitializationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
            acknowledgeFlow: z
              .intersection(
                AcknowledgeFlowSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the configuration information of alarm state changes.' })
          .exactOptional(),
      }),
    )
    .output(CreateAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmModelsAlarmModelName: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        version: z.string().min(1).max(128).exactOptional(),
      }),
    )
    .output(DescribeAlarmModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmModelsAlarmModelName: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        alarmModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'The description of the alarm model.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
        severity: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          })
          .exactOptional(),
        alarmRule: z
          .object({
            simpleRule: z
              .intersection(
                SimpleRuleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A rule that compares an input property value to a threshold value with a comparison operator.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Defines when your alarm is invoked.' }),
        alarmNotification: z
          .object({
            notificationActions: z
              .intersection(
                NotificationActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more notification actions.' })
          .exactOptional(),
        alarmEventActions: z
          .object({
            alarmActions: z
              .intersection(
                AlarmActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more alarm actions.' })
          .exactOptional(),
        alarmCapabilities: z
          .object({
            initializationConfiguration: z
              .intersection(
                InitializationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
            acknowledgeFlow: z
              .intersection(
                AcknowledgeFlowSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the configuration information of alarm state changes.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlarmModelsAlarmModelName: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmModelsAlarmModelNameVersions: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListAlarmModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
