import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CancelTaskExecutionRequestSchema,
  CancelTaskExecutionResponseSchema,
  CreateAgentRequestSchema,
  CreateAgentResponseSchema,
  CreateLocationEfsRequestSchema,
  CreateLocationEfsResponseSchema,
  CreateLocationFsxLustreRequestSchema,
  CreateLocationFsxLustreResponseSchema,
  CreateLocationFsxOntapRequestSchema,
  CreateLocationFsxOntapResponseSchema,
  CreateLocationFsxOpenZfsRequestSchema,
  CreateLocationFsxOpenZfsResponseSchema,
  CreateLocationFsxWindowsRequestSchema,
  CreateLocationFsxWindowsResponseSchema,
  CreateLocationHdfsRequestSchema,
  CreateLocationHdfsResponseSchema,
  CreateLocationNfsRequestSchema,
  CreateLocationNfsResponseSchema,
  CreateLocationObjectStorageRequestSchema,
  CreateLocationObjectStorageResponseSchema,
  CreateLocationS3RequestSchema,
  CreateLocationS3ResponseSchema,
  CreateLocationSmbRequestSchema,
  CreateLocationSmbResponseSchema,
  CreateTaskRequestSchema,
  CreateTaskResponseSchema,
  DeleteAgentRequestSchema,
  DeleteAgentResponseSchema,
  DeleteLocationRequestSchema,
  DeleteLocationResponseSchema,
  DeleteTaskRequestSchema,
  DeleteTaskResponseSchema,
  DescribeAgentRequestSchema,
  DescribeAgentResponseSchema,
  DescribeLocationEfsRequestSchema,
  DescribeLocationEfsResponseSchema,
  DescribeLocationFsxLustreRequestSchema,
  DescribeLocationFsxLustreResponseSchema,
  DescribeLocationFsxOntapRequestSchema,
  DescribeLocationFsxOntapResponseSchema,
  DescribeLocationFsxOpenZfsRequestSchema,
  DescribeLocationFsxOpenZfsResponseSchema,
  DescribeLocationFsxWindowsRequestSchema,
  DescribeLocationFsxWindowsResponseSchema,
  DescribeLocationHdfsRequestSchema,
  DescribeLocationHdfsResponseSchema,
  DescribeLocationNfsRequestSchema,
  DescribeLocationNfsResponseSchema,
  DescribeLocationObjectStorageRequestSchema,
  DescribeLocationObjectStorageResponseSchema,
  DescribeLocationS3RequestSchema,
  DescribeLocationS3ResponseSchema,
  DescribeLocationSmbRequestSchema,
  DescribeLocationSmbResponseSchema,
  DescribeTaskExecutionRequestSchema,
  DescribeTaskExecutionResponseSchema,
  DescribeTaskRequestSchema,
  DescribeTaskResponseSchema,
  ListAgentsResponseSchema,
  ListLocationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTaskExecutionsResponseSchema,
  ListTasksResponseSchema,
  LocationFiltersSchema,
  StartTaskExecutionRequestSchema,
  StartTaskExecutionResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TaggableResourceArnSchema,
  TaskArnSchema,
  TaskFiltersSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateAgentRequestSchema,
  UpdateAgentResponseSchema,
  UpdateLocationHdfsRequestSchema,
  UpdateLocationHdfsResponseSchema,
  UpdateLocationNfsRequestSchema,
  UpdateLocationNfsResponseSchema,
  UpdateLocationObjectStorageRequestSchema,
  UpdateLocationObjectStorageResponseSchema,
  UpdateLocationSmbRequestSchema,
  UpdateLocationSmbResponseSchema,
  UpdateTaskExecutionRequestSchema,
  UpdateTaskExecutionResponseSchema,
  UpdateTaskRequestSchema,
  UpdateTaskResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetFmrsServiceCancelTaskExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CancelTaskExecution',
      description:
        "<p>Stops an DataSync task execution that's in progress. The transfer of some files are abruptly interrupted. File contents that're transferred to the destination might be incomplete or inconsistent with the source files.</p> <p>However, if you start a new task execution using the same task and allow it to finish, file content on the destination will be complete and consistent. This applies to other unexpected failures that interrupt a task execution. In all of these cases, DataSync successfully completes the transfer when you start the next task execution.</p>",
      successDescription: 'Success',
    })
    .input(CancelTaskExecutionRequestSchema)
    .output(CancelTaskExecutionResponseSchema),
  postXAmzTargetFmrsServiceCreateAgent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateAgent',
      description:
        '<p>Activates an DataSync agent that you have deployed in your storage environment. The activation process associates your agent with your account. In the activation process, you specify information such as the Amazon Web Services Region that you want to activate the agent in. You activate the agent in the Amazon Web Services Region where your target locations (in Amazon S3 or Amazon EFS) reside. Your tasks are created in this Amazon Web Services Region.</p> <p>You can activate the agent in a VPC (virtual private cloud) or provide the agent access to a VPC endpoint so you can run tasks without going over the public internet.</p> <p>You can use an agent for more than one location. If a task uses multiple agents, all of them need to have status AVAILABLE for the task to run. If you use multiple agents for a source location, the status of all the agents must be AVAILABLE for the task to run. </p> <p>Agents are automatically updated by Amazon Web Services on a regular basis, using a mechanism that ensures minimal interruption to your tasks.</p>',
      successDescription: 'Success',
    })
    .input(CreateAgentRequestSchema)
    .output(CreateAgentResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationEfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationEfs',
      description:
        'Creates an endpoint for an Amazon EFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-efs-location.html">Creating a location for Amazon EFS</a>.',
      successDescription: 'Success',
    })
    .input(CreateLocationEfsRequestSchema)
    .output(CreateLocationEfsResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationFsxLustre: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
      description: 'Creates an endpoint for an Amazon FSx for Lustre file system.',
      successDescription: 'Success',
    })
    .input(CreateLocationFsxLustreRequestSchema)
    .output(CreateLocationFsxLustreResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationFsxOntap: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
      description:
        'Creates an endpoint for an Amazon FSx for NetApp ONTAP file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html">Creating a location for FSx for ONTAP</a>.',
      successDescription: 'Success',
    })
    .input(CreateLocationFsxOntapRequestSchema)
    .output(CreateLocationFsxOntapResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationFsxOpenZfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
      description:
        '<p>Creates an endpoint for an Amazon FSx for OpenZFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-openzfs-location.html">Creating a location for FSx for OpenZFS</a>.</p> <note> <p>Request parameters related to <code>SMB</code> aren\'t supported with the <code>CreateLocationFsxOpenZfs</code> operation.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateLocationFsxOpenZfsRequestSchema)
    .output(CreateLocationFsxOpenZfsResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationFsxWindows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
      description: 'Creates an endpoint for an Amazon FSx for Windows File Server file system.',
      successDescription: 'Success',
    })
    .input(CreateLocationFsxWindowsRequestSchema)
    .output(CreateLocationFsxWindowsResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationHdfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
      description: 'Creates an endpoint for a Hadoop Distributed File System (HDFS). ',
      successDescription: 'Success',
    })
    .input(CreateLocationHdfsRequestSchema)
    .output(CreateLocationHdfsResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationNfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationNfs',
      description:
        'Defines a file system on a Network File System (NFS) server that can be read from or written to.',
      successDescription: 'Success',
    })
    .input(CreateLocationNfsRequestSchema)
    .output(CreateLocationNfsResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationObjectStorage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
      description:
        'Creates an endpoint for an object storage system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
      successDescription: 'Success',
    })
    .input(CreateLocationObjectStorageRequestSchema)
    .output(CreateLocationObjectStorageResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationS3: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationS3',
      description:
        'Creates an endpoint for an Amazon S3 bucket that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-locations-cli.html#create-location-s3-cli">Create an Amazon S3 location</a>.',
      successDescription: 'Success',
    })
    .input(CreateLocationS3RequestSchema)
    .output(CreateLocationS3ResponseSchema),
  postXAmzTargetFmrsServiceCreateLocationSmb: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateLocationSmb',
      description:
        'Creates an endpoint for a Server Message Block (SMB) file server that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating an SMB location</a>.',
      successDescription: 'Success',
    })
    .input(CreateLocationSmbRequestSchema)
    .output(CreateLocationSmbResponseSchema),
  postXAmzTargetFmrsServiceCreateTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.CreateTask',
      description:
        '<p>Configures a task, which defines where and how DataSync transfers your data.</p> <p>A task includes a source location, a destination location, and the preferences for how and when you want to transfer your data (such as bandwidth limits, scheduling, among other options).</p>',
      successDescription: 'Success',
    })
    .input(CreateTaskRequestSchema)
    .output(CreateTaskResponseSchema),
  postXAmzTargetFmrsServiceDeleteAgent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DeleteAgent',
      description:
        "Deletes an agent. To specify which agent to delete, use the Amazon Resource Name (ARN) of the agent in your request. The operation disassociates the agent from your Amazon Web Services account. However, it doesn't delete the agent virtual machine (VM) from your on-premises environment.",
      successDescription: 'Success',
    })
    .input(DeleteAgentRequestSchema)
    .output(DeleteAgentResponseSchema),
  postXAmzTargetFmrsServiceDeleteLocation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DeleteLocation',
      description: 'Deletes the configuration of a location used by DataSync. ',
      successDescription: 'Success',
    })
    .input(DeleteLocationRequestSchema)
    .output(DeleteLocationResponseSchema),
  postXAmzTargetFmrsServiceDeleteTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DeleteTask',
      description: 'Deletes an DataSync task.',
      successDescription: 'Success',
    })
    .input(DeleteTaskRequestSchema)
    .output(DeleteTaskResponseSchema),
  postXAmzTargetFmrsServiceDescribeAgent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeAgent',
      description:
        'Returns metadata about an DataSync agent, such as its name, endpoint type, and status.',
      successDescription: 'Success',
    })
    .input(DescribeAgentRequestSchema)
    .output(DescribeAgentResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationEfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationEfs',
      description: 'Returns metadata about your DataSync location for an Amazon EFS file system.',
      successDescription: 'Success',
    })
    .input(DescribeLocationEfsRequestSchema)
    .output(DescribeLocationEfsResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationFsxLustre: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
      description:
        'Provides details about how an DataSync location for an Amazon FSx for Lustre file system is configured.',
      successDescription: 'Success',
    })
    .input(DescribeLocationFsxLustreRequestSchema)
    .output(DescribeLocationFsxLustreResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationFsxOntap: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
      description:
        "<p>Provides details about how an DataSync location for an Amazon FSx for NetApp ONTAP file system is configured.</p> <note> <p>If your location uses SMB, the <code>DescribeLocationFsxOntap</code> operation doesn't actually return a <code>Password</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(DescribeLocationFsxOntapRequestSchema)
    .output(DescribeLocationFsxOntapResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
      description:
        "<p>Provides details about how an DataSync location for an Amazon FSx for OpenZFS file system is configured.</p> <note> <p>Response elements related to <code>SMB</code> aren't supported with the <code>DescribeLocationFsxOpenZfs</code> operation.</p> </note>",
      successDescription: 'Success',
    })
    .input(DescribeLocationFsxOpenZfsRequestSchema)
    .output(DescribeLocationFsxOpenZfsResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationFsxWindows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
      description:
        'Returns metadata about an Amazon FSx for Windows File Server location, such as information about its path.',
      successDescription: 'Success',
    })
    .input(DescribeLocationFsxWindowsRequestSchema)
    .output(DescribeLocationFsxWindowsResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationHdfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
      description:
        'Returns metadata, such as the authentication information about the Hadoop Distributed File System (HDFS) location. ',
      successDescription: 'Success',
    })
    .input(DescribeLocationHdfsRequestSchema)
    .output(DescribeLocationHdfsResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationNfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
      description: 'Returns metadata, such as the path information, about an NFS location.',
      successDescription: 'Success',
    })
    .input(DescribeLocationNfsRequestSchema)
    .output(DescribeLocationNfsResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationObjectStorage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
      description: 'Returns metadata about your DataSync location for an object storage system.',
      successDescription: 'Success',
    })
    .input(DescribeLocationObjectStorageRequestSchema)
    .output(DescribeLocationObjectStorageResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationS3: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationS3',
      description: 'Returns metadata, such as bucket name, about an Amazon S3 bucket location.',
      successDescription: 'Success',
    })
    .input(DescribeLocationS3RequestSchema)
    .output(DescribeLocationS3ResponseSchema),
  postXAmzTargetFmrsServiceDescribeLocationSmb: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeLocationSmb',
      description: 'Returns metadata, such as the path and user information about an SMB location.',
      successDescription: 'Success',
    })
    .input(DescribeLocationSmbRequestSchema)
    .output(DescribeLocationSmbResponseSchema),
  postXAmzTargetFmrsServiceDescribeTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeTask',
      description: 'Returns metadata about a task.',
      successDescription: 'Success',
    })
    .input(DescribeTaskRequestSchema)
    .output(DescribeTaskResponseSchema),
  postXAmzTargetFmrsServiceDescribeTaskExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
      description: 'Returns detailed metadata about a task that is being executed.',
      successDescription: 'Success',
    })
    .input(DescribeTaskExecutionRequestSchema)
    .output(DescribeTaskExecutionResponseSchema),
  postXAmzTargetFmrsServiceListAgents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.ListAgents',
      description:
        '<p>Returns a list of DataSync agents that belong to an Amazon Web Services account in the Amazon Web Services Region specified in the request.</p> <p>With pagination, you can reduce the number of agents returned in a response. If you get a truncated list of agents in a response, the response contains a marker that you can specify in your next request to fetch the next page of agents.</p> <p> <code>ListAgents</code> is eventually consistent. This means the result of running the operation might not reflect that you just created or deleted an agent. For example, if you create an agent with <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateAgent.html">CreateAgent</a> and then immediately run <code>ListAgents</code>, that agent might not show up in the list right away. In situations like this, you can always confirm whether an agent has been created (or deleted) by using <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_DescribeAgent.html">DescribeAgent</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAgentsResponseSchema),
  postXAmzTargetFmrsServiceListLocations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.ListLocations',
      description:
        '<p>Returns a list of source and destination locations.</p> <p>If you have more locations than are returned in a response (that is, the response returns only a truncated list of your agents), the response contains a token that you can specify in your next request to fetch the next page of locations.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            LocationFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  postXAmzTargetFmrsServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.ListTagsForResource',
      description: 'Returns all the tags associated with an Amazon Web Services resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          TaggableResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetFmrsServiceListTaskExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.ListTaskExecutions',
      description: 'Returns a list of executed tasks.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TaskArn: z
          .intersection(
            TaskArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTaskExecutionsResponseSchema),
  postXAmzTargetFmrsServiceListTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.ListTasks',
      description: 'Returns a list of the DataSync tasks you created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            TaskFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTasksResponseSchema),
  postXAmzTargetFmrsServiceStartTaskExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.StartTaskExecution',
      description:
        '<p>Starts an DataSync task. For each task, you can only run one task execution at a time.</p> <p>There are several phases to a task execution. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/working-with-task-executions.html#understand-task-execution-statuses">Task execution statuses</a>.</p>',
      successDescription: 'Success',
    })
    .input(StartTaskExecutionRequestSchema)
    .output(StartTaskExecutionResponseSchema),
  postXAmzTargetFmrsServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.TagResource',
      description:
        '<p>Applies a <i>tag</i> to an Amazon Web Services resource. Tags are key-value pairs that can help you manage, filter, and search for your resources.</p> <p>These include DataSync resources, such as locations, tasks, and task executions.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetFmrsServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UntagResource',
      description: 'Removes tags from an Amazon Web Services resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetFmrsServiceUpdateAgent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateAgent',
      description: 'Updates the name of an agent.',
      successDescription: 'Success',
    })
    .input(UpdateAgentRequestSchema)
    .output(UpdateAgentResponseSchema),
  postXAmzTargetFmrsServiceUpdateLocationHdfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateLocationHdfs',
      description:
        'Updates some parameters of a previously created location for a Hadoop Distributed File System cluster.',
      successDescription: 'Success',
    })
    .input(UpdateLocationHdfsRequestSchema)
    .output(UpdateLocationHdfsResponseSchema),
  postXAmzTargetFmrsServiceUpdateLocationNfs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateLocationNfs',
      description:
        'Updates some of the parameters of a previously created location for Network File System (NFS) access. For information about creating an NFS location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html">Creating a location for NFS</a>.',
      successDescription: 'Success',
    })
    .input(UpdateLocationNfsRequestSchema)
    .output(UpdateLocationNfsResponseSchema),
  postXAmzTargetFmrsServiceUpdateLocationObjectStorage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
      description:
        'Updates some parameters of an existing object storage location that DataSync accesses for a transfer. For information about creating a self-managed object storage location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
      successDescription: 'Success',
    })
    .input(UpdateLocationObjectStorageRequestSchema)
    .output(UpdateLocationObjectStorageResponseSchema),
  postXAmzTargetFmrsServiceUpdateLocationSmb: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateLocationSmb',
      description:
        'Updates some of the parameters of a previously created location for Server Message Block (SMB) file system access. For information about creating an SMB location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating a location for SMB</a>.',
      successDescription: 'Success',
    })
    .input(UpdateLocationSmbRequestSchema)
    .output(UpdateLocationSmbResponseSchema),
  postXAmzTargetFmrsServiceUpdateTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateTask',
      description: 'Updates the metadata associated with a task.',
      successDescription: 'Success',
    })
    .input(UpdateTaskRequestSchema)
    .output(UpdateTaskResponseSchema),
  postXAmzTargetFmrsServiceUpdateTaskExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=FmrsService.UpdateTaskExecution',
      description:
        '<p>Updates execution of a task.</p> <p>You can modify bandwidth throttling for a task execution that is running or queued. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/working-with-task-executions.html#adjust-bandwidth-throttling">Adjusting Bandwidth Throttling for a Task Execution</a>.</p> <note> <p>The only <code>Option</code> that can be modified by <code>UpdateTaskExecution</code> is <code> <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Options.html#DataSync-Type-Options-BytesPerSecond">BytesPerSecond</a> </code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateTaskExecutionRequestSchema)
    .output(UpdateTaskExecutionResponseSchema),
}
