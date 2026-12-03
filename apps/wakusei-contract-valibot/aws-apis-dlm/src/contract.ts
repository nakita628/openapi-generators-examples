import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActionListSchema,
  CreateLifecyclePolicyResponseSchema,
  DeleteLifecyclePolicyResponseSchema,
  EventSourceSchema,
  GetLifecyclePoliciesResponseSchema,
  GetLifecyclePolicyResponseSchema,
  ListTagsForResourceResponseSchema,
  ParametersSchema,
  PolicyIdSchema,
  PolicyTypeValuesSchema,
  ResourceLocationListSchema,
  ResourceTypeValuesListSchema,
  ResourceTypeValuesSchema,
  ScheduleListSchema,
  TagFilterSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TargetTagListSchema,
  UntagResourceResponseSchema,
  UpdateLifecyclePolicyResponseSchema,
} from './components'

export const contract = {
  getPolicies: oc
    .route({
      method: 'GET',
      path: '/policies',
      description:
        '<p>Gets summary information about all or the specified data lifecycle policies.</p> <p>To get complete information about a policy, use <a>GetLifecyclePolicy</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyIdSchema),
          ),
        ),
        state: v.optional(v.picklist(['ENABLED', 'DISABLED', 'ERROR'])),
        resourceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceTypeValuesSchema),
            v.length(1),
          ),
        ),
        targetTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagFilterSchema),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        tagsToAdd: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagFilterSchema),
            v.minLength(0),
            v.maxLength(50),
          ),
        ),
      }),
    )
    .output(GetLifecyclePoliciesResponseSchema),
  postPolicies: oc
    .route({
      method: 'POST',
      path: '/policies',
      description:
        'Creates a policy to manage the lifecycle of the specified Amazon Web Services resources. You can create up to 100 lifecycle policies.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExecutionRoleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          ),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9A-Za-z _-]+/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description(
            'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
          ),
        ),
        State: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The desired activation state of the lifecycle policy after creation.'),
        ),
        PolicyDetails: v.pipe(
          v.partial(
            v.object({
              PolicyType: v.intersect([
                PolicyTypeValuesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                  ),
                ),
              ]),
              ResourceTypes: v.intersect([
                ResourceTypeValuesListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                  ),
                ),
              ]),
              ResourceLocations: v.intersect([
                ResourceLocationListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                  ),
                ),
              ]),
              TargetTags: v.intersect([
                TargetTagListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                  ),
                ),
              ]),
              Schedules: v.intersect([
                ScheduleListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                  ),
                ),
              ]),
              Parameters: v.intersect([
                ParametersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                  ),
                ),
              ]),
              EventSource: v.intersect([
                EventSourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                  ),
                ),
              ]),
              Actions: v.intersect([
                ActionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the lifecycle policy during creation.'),
          ),
        ),
      }),
    )
    .output(CreateLifecyclePolicyResponseSchema),
  getPoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/policies/{policyId}/',
      description: 'Gets detailed information about the specified lifecycle policy.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/policy-[A-Za-z0-9]+/),
          v.minCodePoints(0),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(GetLifecyclePolicyResponseSchema),
  deletePoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/policies/{policyId}/',
      description:
        '<p>Deletes the specified lifecycle policy and halts the automated operations that the policy specified.</p> <p>For more information about deleting a policy, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/view-modify-delete.html#delete">Delete lifecycle policies</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/policy-[A-Za-z0-9]+/),
          v.minCodePoints(0),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DeleteLifecyclePolicyResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
          ),
          v.minCodePoints(0),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds the specified tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
          ),
          v.minCodePoints(0),
          v.maxCodePoints(2048),
        ),
        Tags: v.pipe(v.record(v.string(), TagValueSchema), v.description('One or more tags.')),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes the specified tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
          ),
          v.minCodePoints(0),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  patchPoliciesPolicyId: oc
    .route({
      method: 'PATCH',
      path: '/policies/{policyId}',
      description:
        '<p>Updates the specified lifecycle policy.</p> <p>For more information about updating a policy, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/view-modify-delete.html#modify">Modify lifecycle policies</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/policy-[A-Za-z0-9]+/),
          v.minCodePoints(0),
          v.maxCodePoints(64),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/),
              v.minCodePoints(0),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
            ),
          ),
        ),
        State: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The desired activation state of the lifecycle policy after creation.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z _-]+/),
              v.minCodePoints(0),
              v.maxCodePoints(500),
            ),
            v.description('A description of the lifecycle policy.'),
          ),
        ),
        PolicyDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                PolicyType: v.intersect([
                  PolicyTypeValuesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                    ),
                  ),
                ]),
                ResourceTypes: v.intersect([
                  ResourceTypeValuesListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                    ),
                  ),
                ]),
                ResourceLocations: v.intersect([
                  ResourceLocationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                    ),
                  ),
                ]),
                TargetTags: v.intersect([
                  TargetTagListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                    ),
                  ),
                ]),
                Schedules: v.intersect([
                  ScheduleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  ParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                    ),
                  ),
                ]),
                EventSource: v.intersect([
                  EventSourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                    ),
                  ),
                ]),
                Actions: v.intersect([
                  ActionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateLifecyclePolicyResponseSchema),
}
