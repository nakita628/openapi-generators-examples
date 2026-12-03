import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ArnSchema,
  CreateActivityInputSchema,
  CreateActivityOutputSchema,
  CreateStateMachineAliasInputSchema,
  CreateStateMachineAliasOutputSchema,
  CreateStateMachineInputSchema,
  CreateStateMachineOutputSchema,
  DeleteActivityInputSchema,
  DeleteActivityOutputSchema,
  DeleteStateMachineAliasInputSchema,
  DeleteStateMachineAliasOutputSchema,
  DeleteStateMachineInputSchema,
  DeleteStateMachineOutputSchema,
  DeleteStateMachineVersionInputSchema,
  DeleteStateMachineVersionOutputSchema,
  DescribeActivityInputSchema,
  DescribeActivityOutputSchema,
  DescribeExecutionInputSchema,
  DescribeExecutionOutputSchema,
  DescribeMapRunInputSchema,
  DescribeMapRunOutputSchema,
  DescribeStateMachineAliasInputSchema,
  DescribeStateMachineAliasOutputSchema,
  DescribeStateMachineForExecutionInputSchema,
  DescribeStateMachineForExecutionOutputSchema,
  DescribeStateMachineInputSchema,
  DescribeStateMachineOutputSchema,
  ExecutionStatusSchema,
  GetActivityTaskInputSchema,
  GetActivityTaskOutputSchema,
  GetExecutionHistoryOutputSchema,
  IncludeExecutionDataGetExecutionHistorySchema,
  ListActivitiesOutputSchema,
  ListExecutionsOutputSchema,
  ListMapRunsOutputSchema,
  ListStateMachineAliasesInputSchema,
  ListStateMachineAliasesOutputSchema,
  ListStateMachineVersionsInputSchema,
  ListStateMachineVersionsOutputSchema,
  ListStateMachinesOutputSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  LongArnSchema,
  PublishStateMachineVersionInputSchema,
  PublishStateMachineVersionOutputSchema,
  ReverseOrderSchema,
  SendTaskFailureInputSchema,
  SendTaskFailureOutputSchema,
  SendTaskHeartbeatInputSchema,
  SendTaskHeartbeatOutputSchema,
  SendTaskSuccessInputSchema,
  SendTaskSuccessOutputSchema,
  StartExecutionInputSchema,
  StartExecutionOutputSchema,
  StartSyncExecutionInputSchema,
  StartSyncExecutionOutputSchema,
  StopExecutionInputSchema,
  StopExecutionOutputSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  UpdateMapRunInputSchema,
  UpdateMapRunOutputSchema,
  UpdateStateMachineAliasInputSchema,
  UpdateStateMachineAliasOutputSchema,
  UpdateStateMachineInputSchema,
  UpdateStateMachineOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSStepFunctionsCreateActivity: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.CreateActivity',
      description:
        "<p>Creates an activity. An activity is a task that you write in any programming language and host on any machine that has access to Step Functions. Activities must poll Step Functions using the <code>GetActivityTask</code> API action and respond using <code>SendTask*</code> API actions. This function lets Step Functions know the existence of your activity and returns an identifier for use in a state machine and when polling from the activity.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <note> <p> <code>CreateActivity</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if it was already created. <code>CreateActivity</code>'s idempotency check is based on the activity <code>name</code>. If a following request has different <code>tags</code> values, Step Functions will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>tags</code> will not be updated, even if they are different.</p> </note>",
      successDescription: 'Success',
    })
    .input(CreateActivityInputSchema)
    .output(CreateActivityOutputSchema),
  postXAmzTargetAWSStepFunctionsCreateStateMachine: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
      description:
        '<p>Creates a state machine. A state machine consists of a collection of states that can do work (<code>Task</code> states), determine to which states to transition next (<code>Choice</code> states), stop an execution with an error (<code>Fail</code> states), and so on. State machines are specified using a JSON-based, structured language. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a> in the Step Functions User Guide.</p> <p>If you set the <code>publish</code> parameter of this API action to <code>true</code>, it publishes version <code>1</code> as the first revision of the state machine.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <note> <p> <code>CreateStateMachine</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if it was already created. <code>CreateStateMachine</code>\'s idempotency check is based on the state machine <code>name</code>, <code>definition</code>, <code>type</code>, <code>LoggingConfiguration</code>, and <code>TracingConfiguration</code>. The check is also based on the <code>publish</code> and <code>versionDescription</code> parameters. If a following request has a different <code>roleArn</code> or <code>tags</code>, Step Functions will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>roleArn</code> and <code>tags</code> will not be updated, even if they are different.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateStateMachineInputSchema)
    .output(CreateStateMachineOutputSchema),
  postXAmzTargetAWSStepFunctionsCreateStateMachineAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias',
      description:
        '<p>Creates an <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> for a state machine that points to one or two <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">versions</a> of the same state machine. You can set your application to call <a>StartExecution</a> with an alias and update the version the alias uses without changing the client\'s code.</p> <p>You can also map an alias to split <a>StartExecution</a> requests between two versions of a state machine. To do this, add a second <code>RoutingConfig</code> object in the <code>routingConfiguration</code> parameter. You must also specify the percentage of execution run requests each version should receive in both <code>RoutingConfig</code> objects. Step Functions randomly chooses which version runs a given execution based on the percentage you specify.</p> <p>To create an alias that points to a single version, specify a single <code>RoutingConfig</code> object with a <code>weight</code> set to 100.</p> <p>You can create up to 100 aliases for each state machine. You must delete unused aliases using the <a>DeleteStateMachineAlias</a> API action.</p> <p> <code>CreateStateMachineAlias</code> is an idempotent API. Step Functions bases the idempotency check on the <code>stateMachineArn</code>, <code>description</code>, <code>name</code>, and <code>routingConfiguration</code> parameters. Requests that contain the same values for these parameters return a successful idempotent response without creating a duplicate resource.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CreateStateMachineAliasInputSchema)
    .output(CreateStateMachineAliasOutputSchema),
  postXAmzTargetAWSStepFunctionsDeleteActivity: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DeleteActivity',
      description: 'Deletes an activity.',
      successDescription: 'Success',
    })
    .input(DeleteActivityInputSchema)
    .output(DeleteActivityOutputSchema),
  postXAmzTargetAWSStepFunctionsDeleteStateMachine: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachine',
      description:
        '<p>Deletes a state machine. This is an asynchronous operation: It sets the state machine\'s status to <code>DELETING</code> and begins the deletion process. </p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine</code> </p> </li> </ul> <p>This API action also deletes all <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">versions</a> and <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">aliases</a> associated with a state machine.</p> <note> <p>For <code>EXPRESS</code> state machines, the deletion happens eventually (usually in less than a minute). Running executions may emit logs after <code>DeleteStateMachine</code> API is called.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteStateMachineInputSchema)
    .output(DeleteStateMachineOutputSchema),
  postXAmzTargetAWSStepFunctionsDeleteStateMachineAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
      description:
        '<p>Deletes a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <p>After you delete a state machine alias, you can\'t use it to start executions. When you delete a state machine alias, Step Functions doesn\'t delete the state machine versions that alias references.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(DeleteStateMachineAliasInputSchema)
    .output(DeleteStateMachineAliasOutputSchema),
  postXAmzTargetAWSStepFunctionsDeleteStateMachineVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
      description:
        '<p>Deletes a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>. After you delete a version, you can\'t call <a>StartExecution</a> using that version\'s ARN or use the version with a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <note> <p>Deleting a state machine version won\'t terminate its in-progress executions.</p> </note> <note> <p>You can\'t delete a state machine version currently referenced by one or more aliases. Before you delete a version, you must either delete the aliases or update them to point to another state machine version.</p> </note> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>PublishStateMachineVersion</a> </p> </li> <li> <p> <a>ListStateMachineVersions</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(DeleteStateMachineVersionInputSchema)
    .output(DeleteStateMachineVersionOutputSchema),
  postXAmzTargetAWSStepFunctionsDescribeActivity: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
      description:
        '<p>Describes an activity.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeActivityInputSchema)
    .output(DescribeActivityOutputSchema),
  postXAmzTargetAWSStepFunctionsDescribeExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DescribeExecution',
      description:
        "<p>Provides information about a state machine execution, such as the state machine associated with the execution, the execution input and output, and relevant execution metadata. Use this API action to return the Map Run Amazon Resource Name (ARN) if the execution was dispatched by a Map Run.</p> <p>If you specify a version or alias ARN when you call the <a>StartExecution</a> API action, <code>DescribeExecution</code> returns that ARN.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>Executions of an <code>EXPRESS</code> state machinearen't supported by <code>DescribeExecution</code> unless a Map Run dispatched them.</p>",
      successDescription: 'Success',
    })
    .input(DescribeExecutionInputSchema)
    .output(DescribeExecutionOutputSchema),
  postXAmzTargetAWSStepFunctionsDescribeMapRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
      description:
        'Provides information about a Map Run\'s configuration, progress, and results. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeMapRunInputSchema)
    .output(DescribeMapRunOutputSchema),
  postXAmzTargetAWSStepFunctionsDescribeStateMachine: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
      description:
        "<p>Provides information about a state machine's definition, its IAM role Amazon Resource Name (ARN), and configuration.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>This API action returns the details for a state machine version if the <code>stateMachineArn</code> you specify is a state machine version ARN.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>",
      successDescription: 'Success',
    })
    .input(DescribeStateMachineInputSchema)
    .output(DescribeStateMachineOutputSchema),
  postXAmzTargetAWSStepFunctionsDescribeStateMachineAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
      description:
        '<p>Returns details about a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(DescribeStateMachineAliasInputSchema)
    .output(DescribeStateMachineAliasOutputSchema),
  postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
      description:
        "<p>Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>",
      successDescription: 'Success',
    })
    .input(DescribeStateMachineForExecutionInputSchema)
    .output(DescribeStateMachineForExecutionOutputSchema),
  postXAmzTargetAWSStepFunctionsGetActivityTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.GetActivityTask',
      description:
        '<p>Used by workers to retrieve a task (with the specified activity ARN) which has been scheduled for execution by a running state machine. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available (i.e. an execution of a task of this type is needed.) The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns a <code>taskToken</code> with a null string.</p> <note> <p>This API action isn\'t logged in CloudTrail.</p> </note> <important> <p>Workers should set their client side socket timeout to at least 65 seconds (5 seconds higher than the maximum time the service may hold the poll request).</p> <p>Polling with <code>GetActivityTask</code> can cause latency in some implementations. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/bp-activity-pollers.html">Avoid Latency When Polling for Activity Tasks</a> in the Step Functions Developer Guide.</p> </important>',
      successDescription: 'Success',
    })
    .input(GetActivityTaskInputSchema)
    .output(GetActivityTaskOutputSchema),
  postXAmzTargetAWSStepFunctionsGetExecutionHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
      description:
        '<p>Returns the history of the specified execution as a list of events. By default, the results are returned in ascending order of the <code>timeStamp</code> of the events. Use the <code>reverseOrder</code> parameter to get the latest events first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        executionArn: z.intersection(
          ArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the execution.' }),
        ),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description: 'Lists events in descending order of their <code>timeStamp</code>.',
              }),
          )
          .exactOptional(),
        includeExecutionData: z
          .intersection(
            IncludeExecutionDataGetExecutionHistorySchema,
            z
              .any()
              .meta({
                description:
                  'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetExecutionHistoryOutputSchema),
  postXAmzTargetAWSStepFunctionsListActivities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListActivities',
      description:
        '<p>Lists the existing activities.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListActivitiesOutputSchema),
  postXAmzTargetAWSStepFunctionsListExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
      description:
        '<p>Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN.</p> <p>You can also provide a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> ARN or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a> ARN to list the executions associated with a specific alias or version.</p> <p>Results are sorted by time, with the most recent execution first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        stateMachineArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
              }),
          )
          .exactOptional(),
        statusFilter: z
          .intersection(
            ExecutionStatusSchema,
            z
              .any()
              .meta({
                description:
                  'If specified, only list the executions whose current execution status matches the given filter.',
              }),
          )
          .exactOptional(),
        mapRunArn: z
          .intersection(
            LongArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExecutionsOutputSchema),
  postXAmzTargetAWSStepFunctionsListMapRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListMapRuns',
      description:
        'Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call <code>DescribeMapRun</code> to obtain more information, if needed.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        executionArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
            }),
        ),
      }),
    )
    .output(ListMapRunsOutputSchema),
  postXAmzTargetAWSStepFunctionsListStateMachineAliases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
      description:
        '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">aliases</a> for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. </p> <p>To list aliases that reference a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, you can specify the version ARN in the <code>stateMachineArn</code> parameter.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(ListStateMachineAliasesInputSchema)
    .output(ListStateMachineAliasesOutputSchema),
  postXAmzTargetAWSStepFunctionsListStateMachineVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
      description:
        '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">versions</a> for the specified state machine Amazon Resource Name (ARN).</p> <p>The results are sorted in descending order of the version creation time.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>PublishStateMachineVersion</a> </p> </li> <li> <p> <a>DeleteStateMachineVersion</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(ListStateMachineVersionsInputSchema)
    .output(ListStateMachineVersionsOutputSchema),
  postXAmzTargetAWSStepFunctionsListStateMachines: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
      description:
        '<p>Lists the existing state machines.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListStateMachinesOutputSchema),
  postXAmzTargetAWSStepFunctionsListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
      description:
        '<p>List tags for a given resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetAWSStepFunctionsPublishStateMachineVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
      description:
        "<p>Creates a <a href=\"https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html\">version</a> from the current revision of a state machine. Use versions to create immutable snapshots of your state machine. You can start executions from versions either directly or with an alias. To create an alias, use <a>CreateStateMachineAlias</a>.</p> <p>You can publish up to 1000 versions for each state machine. You must manually delete unused versions using the <a>DeleteStateMachineVersion</a> API action.</p> <p> <code>PublishStateMachineVersion</code> is an idempotent API. It doesn't create a duplicate state machine version if it already exists for the current revision. Step Functions bases <code>PublishStateMachineVersion</code>'s idempotency check on the <code>stateMachineArn</code>, <code>name</code>, and <code>revisionId</code> parameters. Requests with the same parameters return a successful idempotent response. If you don't specify a <code>revisionId</code>, Step Functions checks for a previously published version of the state machine's current revision.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>DeleteStateMachineVersion</a> </p> </li> <li> <p> <a>ListStateMachineVersions</a> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(PublishStateMachineVersionInputSchema)
    .output(PublishStateMachineVersionOutputSchema),
  postXAmzTargetAWSStepFunctionsSendTaskFailure: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
      description:
        'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> failed.',
      successDescription: 'Success',
    })
    .input(SendTaskFailureInputSchema)
    .output(SendTaskFailureOutputSchema),
  postXAmzTargetAWSStepFunctionsSendTaskHeartbeat: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
      description:
        '<p>Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report to Step Functions that the task represented by the specified <code>taskToken</code> is still making progress. This action resets the <code>Heartbeat</code> clock. The <code>Heartbeat</code> threshold is specified in the state machine\'s Amazon States Language definition (<code>HeartbeatSeconds</code>). This action does not in itself create an event in the execution history. However, if the task times out, the execution history contains an <code>ActivityTimedOut</code> entry for activities, or a <code>TaskTimedOut</code> entry for for tasks using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-sync">job run</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern.</p> <note> <p>The <code>Timeout</code> of a task, defined in the state machine\'s Amazon States Language definition, is its maximum allowed duration, regardless of the number of <a>SendTaskHeartbeat</a> requests received. Use <code>HeartbeatSeconds</code> to configure the timeout interval for heartbeats.</p> </note>',
      successDescription: 'Success',
    })
    .input(SendTaskHeartbeatInputSchema)
    .output(SendTaskHeartbeatOutputSchema),
  postXAmzTargetAWSStepFunctionsSendTaskSuccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
      description:
        'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> completed successfully.',
      successDescription: 'Success',
    })
    .input(SendTaskSuccessInputSchema)
    .output(SendTaskSuccessOutputSchema),
  postXAmzTargetAWSStepFunctionsStartExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.StartExecution',
      description:
        '<p>Starts a state machine execution.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>If you start an execution with an unqualified state machine ARN, Step Functions uses the latest revision of the state machine for the execution.</p> <p>To start executions of a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, call <code>StartExecution</code> and provide the version ARN or the ARN of an <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> that points to the version.</p> <note> <p> <code>StartExecution</code> is idempotent for <code>STANDARD</code> workflows. For a <code>STANDARD</code> workflow, if you call <code>StartExecution</code> with the same name and input as a running execution, the call succeeds and return the same response as the original request. If the execution is closed or if the input is different, it returns a <code>400 ExecutionAlreadyExists</code> error. You can reuse names after 90 days. </p> <p> <code>StartExecution</code> isn\'t idempotent for <code>EXPRESS</code> workflows. </p> </note>',
      successDescription: 'Success',
    })
    .input(StartExecutionInputSchema)
    .output(StartExecutionOutputSchema),
  postXAmzTargetAWSStepFunctionsStartSyncExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
      description:
        "<p>Starts a Synchronous Express state machine execution. <code>StartSyncExecution</code> is not available for <code>STANDARD</code> workflows.</p> <note> <p> <code>StartSyncExecution</code> will return a <code>200 OK</code> response, even if your execution fails, because the status code in the API response doesn't reflect function errors. Error codes are reserved for errors that prevent your execution from running, such as permissions errors, limit errors, or issues with your state machine code and configuration. </p> </note> <note> <p>This API action isn't logged in CloudTrail.</p> </note>",
      successDescription: 'Success',
    })
    .input(StartSyncExecutionInputSchema)
    .output(StartSyncExecutionOutputSchema),
  postXAmzTargetAWSStepFunctionsStopExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.StopExecution',
      description:
        '<p>Stops an execution.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
      successDescription: 'Success',
    })
    .input(StopExecutionInputSchema)
    .output(StopExecutionOutputSchema),
  postXAmzTargetAWSStepFunctionsTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.TagResource',
      description:
        '<p>Add a tag to a Step Functions resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetAWSStepFunctionsUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.UntagResource',
      description: 'Remove a tag from a Step Functions resource',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
  postXAmzTargetAWSStepFunctionsUpdateMapRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
      description:
        "Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure.",
      successDescription: 'Success',
    })
    .input(UpdateMapRunInputSchema)
    .output(UpdateMapRunOutputSchema),
  postXAmzTargetAWSStepFunctionsUpdateStateMachine: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
      description:
        '<p>Updates an existing state machine by modifying its <code>definition</code>, <code>roleArn</code>, or <code>loggingConfiguration</code>. Running executions will continue to use the previous <code>definition</code> and <code>roleArn</code>. You must include at least one of <code>definition</code> or <code>roleArn</code> or you will receive a <code>MissingRequiredParameter</code> error.</p> <p>A qualified state machine ARN refers to a <i>Distributed Map state</i> defined within a state machine. For example, the qualified state machine ARN <code>arn:partition:states:region:account-id:stateMachine:stateMachineName/mapStateLabel</code> refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in the state machine named <code>stateMachineName</code>.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>After you update your state machine, you can set the <code>publish</code> parameter to <code>true</code> in the same action to publish a new <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>. This way, you can opt-in to strict versioning of your state machine.</p> <note> <p>Step Functions assigns monotonically increasing integers for state machine versions, starting at version number 1.</p> </note> <note> <p>All <code>StartExecution</code> calls within a few seconds use the updated <code>definition</code> and <code>roleArn</code>. Executions started immediately after you call <code>UpdateStateMachine</code> may use the previous state machine <code>definition</code> and <code>roleArn</code>. </p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateStateMachineInputSchema)
    .output(UpdateStateMachineOutputSchema),
  postXAmzTargetAWSStepFunctionsUpdateStateMachineAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
      description:
        '<p>Updates the configuration of an existing state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> by modifying its <code>description</code> or <code>routingConfiguration</code>.</p> <p>You must specify at least one of the <code>description</code> or <code>routingConfiguration</code> parameters to update a state machine alias.</p> <note> <p> <code>UpdateStateMachineAlias</code> is an idempotent API. Step Functions bases the idempotency check on the <code>stateMachineAliasArn</code>, <code>description</code>, and <code>routingConfiguration</code> parameters. Requests with the same parameters return an idempotent response.</p> </note> <note> <p>This operation is eventually consistent. All <a>StartExecution</a> requests made within a few seconds use the latest alias configuration. Executions started immediately after calling <code>UpdateStateMachineAlias</code> may use the previous routing configuration.</p> </note> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(UpdateStateMachineAliasInputSchema)
    .output(UpdateStateMachineAliasOutputSchema),
}
