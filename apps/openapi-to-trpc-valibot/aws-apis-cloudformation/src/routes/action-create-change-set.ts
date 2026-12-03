import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CapabilitySchema,
  MonitoringTimeInMinutesSchema,
  NotificationARNSchema,
  ParameterSchema,
  ResourceToImportSchema,
  ResourceTypeSchema,
  RollbackTriggersSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateChangeSetRouter = t.router({
  getActionCreateChangeSet: t.procedure
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        UsePreviousTemplate: v.optional(v.boolean()),
        Parameters: v.optional(v.array(ParameterSchema)),
        Capabilities: v.optional(v.array(CapabilitySchema)),
        ResourceTypes: v.optional(v.array(ResourceTypeSchema)),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        RollbackConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RollbackTriggers: v.intersect([
                  RollbackTriggersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                    ),
                  ),
                ]),
                MonitoringTimeInMinutes: v.intersect([
                  MonitoringTimeInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
            ),
          ),
        ),
        NotificationARNs: v.optional(v.pipe(v.array(NotificationARNSchema), v.maxLength(5))),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        ClientToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        ChangeSetType: v.optional(v.picklist(['CREATE', 'UPDATE', 'IMPORT'])),
        ResourcesToImport: v.optional(v.pipe(v.array(ResourceToImportSchema), v.maxLength(200))),
        IncludeNestedStacks: v.optional(v.boolean()),
        OnStackFailure: v.optional(v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])),
        Action: v.literal('CreateChangeSet'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateChangeSet: t.procedure
    .input(v.object({ Action: v.literal('CreateChangeSet'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
