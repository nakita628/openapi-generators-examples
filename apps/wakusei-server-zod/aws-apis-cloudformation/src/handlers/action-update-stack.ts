import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CapabilitySchema,
  MonitoringTimeInMinutesSchema,
  NotificationARNSchema,
  ParameterSchema,
  ResourceTypeSchema,
  RollbackTriggersSchema,
  TagSchema,
} from '../components'

export const getActionUpdateStack = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateStack',
    description:
      '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string(),
      TemplateBody: z.string().min(1).exactOptional(),
      TemplateURL: z.string().min(1).max(1024).exactOptional(),
      UsePreviousTemplate: z.stringbool().exactOptional(),
      StackPolicyDuringUpdateBody: z.string().min(1).max(16384).exactOptional(),
      StackPolicyDuringUpdateURL: z.string().min(1).max(1350).exactOptional(),
      Parameters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ParameterSchema),
        )
        .exactOptional(),
      Capabilities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CapabilitySchema),
        )
        .exactOptional(),
      ResourceTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ResourceTypeSchema),
        )
        .exactOptional(),
      RoleARN: z.string().min(20).max(2048).exactOptional(),
      RollbackConfiguration: z
        .object({
          RollbackTriggers: z
            .intersection(
              RollbackTriggersSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                }),
            )
            .exactOptional(),
          MonitoringTimeInMinutes: z
            .intersection(
              MonitoringTimeInMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        })
        .exactOptional(),
      StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
      StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
      NotificationARNs: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NotificationARNSchema).max(5),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).max(50),
        )
        .exactOptional(),
      DisableRollback: z.stringbool().exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128)
        .exactOptional(),
      RetainExceptOnCreate: z.stringbool().exactOptional(),
      Action: z.literal('UpdateStack'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateStack = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateStack',
    description:
      '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UpdateStack'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
