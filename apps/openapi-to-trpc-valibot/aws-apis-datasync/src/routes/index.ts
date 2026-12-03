import { initTRPC } from '@trpc/server'
import { XAmzTargetFmrsServiceCancelTaskExecutionRouter } from './x-amz-target-fmrs-service-cancel-task-execution'
import { XAmzTargetFmrsServiceCreateAgentRouter } from './x-amz-target-fmrs-service-create-agent'
import { XAmzTargetFmrsServiceCreateLocationEfsRouter } from './x-amz-target-fmrs-service-create-location-efs'
import { XAmzTargetFmrsServiceCreateLocationFsxLustreRouter } from './x-amz-target-fmrs-service-create-location-fsx-lustre'
import { XAmzTargetFmrsServiceCreateLocationFsxOntapRouter } from './x-amz-target-fmrs-service-create-location-fsx-ontap'
import { XAmzTargetFmrsServiceCreateLocationFsxOpenZfsRouter } from './x-amz-target-fmrs-service-create-location-fsx-open-zfs'
import { XAmzTargetFmrsServiceCreateLocationFsxWindowsRouter } from './x-amz-target-fmrs-service-create-location-fsx-windows'
import { XAmzTargetFmrsServiceCreateLocationHdfsRouter } from './x-amz-target-fmrs-service-create-location-hdfs'
import { XAmzTargetFmrsServiceCreateLocationNfsRouter } from './x-amz-target-fmrs-service-create-location-nfs'
import { XAmzTargetFmrsServiceCreateLocationObjectStorageRouter } from './x-amz-target-fmrs-service-create-location-object-storage'
import { XAmzTargetFmrsServiceCreateLocationS3Router } from './x-amz-target-fmrs-service-create-location-s3'
import { XAmzTargetFmrsServiceCreateLocationSmbRouter } from './x-amz-target-fmrs-service-create-location-smb'
import { XAmzTargetFmrsServiceCreateTaskRouter } from './x-amz-target-fmrs-service-create-task'
import { XAmzTargetFmrsServiceDeleteAgentRouter } from './x-amz-target-fmrs-service-delete-agent'
import { XAmzTargetFmrsServiceDeleteLocationRouter } from './x-amz-target-fmrs-service-delete-location'
import { XAmzTargetFmrsServiceDeleteTaskRouter } from './x-amz-target-fmrs-service-delete-task'
import { XAmzTargetFmrsServiceDescribeAgentRouter } from './x-amz-target-fmrs-service-describe-agent'
import { XAmzTargetFmrsServiceDescribeLocationEfsRouter } from './x-amz-target-fmrs-service-describe-location-efs'
import { XAmzTargetFmrsServiceDescribeLocationFsxLustreRouter } from './x-amz-target-fmrs-service-describe-location-fsx-lustre'
import { XAmzTargetFmrsServiceDescribeLocationFsxOntapRouter } from './x-amz-target-fmrs-service-describe-location-fsx-ontap'
import { XAmzTargetFmrsServiceDescribeLocationFsxOpenZfsRouter } from './x-amz-target-fmrs-service-describe-location-fsx-open-zfs'
import { XAmzTargetFmrsServiceDescribeLocationFsxWindowsRouter } from './x-amz-target-fmrs-service-describe-location-fsx-windows'
import { XAmzTargetFmrsServiceDescribeLocationHdfsRouter } from './x-amz-target-fmrs-service-describe-location-hdfs'
import { XAmzTargetFmrsServiceDescribeLocationNfsRouter } from './x-amz-target-fmrs-service-describe-location-nfs'
import { XAmzTargetFmrsServiceDescribeLocationObjectStorageRouter } from './x-amz-target-fmrs-service-describe-location-object-storage'
import { XAmzTargetFmrsServiceDescribeLocationS3Router } from './x-amz-target-fmrs-service-describe-location-s3'
import { XAmzTargetFmrsServiceDescribeLocationSmbRouter } from './x-amz-target-fmrs-service-describe-location-smb'
import { XAmzTargetFmrsServiceDescribeTaskRouter } from './x-amz-target-fmrs-service-describe-task'
import { XAmzTargetFmrsServiceDescribeTaskExecutionRouter } from './x-amz-target-fmrs-service-describe-task-execution'
import { XAmzTargetFmrsServiceListAgentsRouter } from './x-amz-target-fmrs-service-list-agents'
import { XAmzTargetFmrsServiceListLocationsRouter } from './x-amz-target-fmrs-service-list-locations'
import { XAmzTargetFmrsServiceListTagsForResourceRouter } from './x-amz-target-fmrs-service-list-tags-for-resource'
import { XAmzTargetFmrsServiceListTaskExecutionsRouter } from './x-amz-target-fmrs-service-list-task-executions'
import { XAmzTargetFmrsServiceListTasksRouter } from './x-amz-target-fmrs-service-list-tasks'
import { XAmzTargetFmrsServiceStartTaskExecutionRouter } from './x-amz-target-fmrs-service-start-task-execution'
import { XAmzTargetFmrsServiceTagResourceRouter } from './x-amz-target-fmrs-service-tag-resource'
import { XAmzTargetFmrsServiceUntagResourceRouter } from './x-amz-target-fmrs-service-untag-resource'
import { XAmzTargetFmrsServiceUpdateAgentRouter } from './x-amz-target-fmrs-service-update-agent'
import { XAmzTargetFmrsServiceUpdateLocationHdfsRouter } from './x-amz-target-fmrs-service-update-location-hdfs'
import { XAmzTargetFmrsServiceUpdateLocationNfsRouter } from './x-amz-target-fmrs-service-update-location-nfs'
import { XAmzTargetFmrsServiceUpdateLocationObjectStorageRouter } from './x-amz-target-fmrs-service-update-location-object-storage'
import { XAmzTargetFmrsServiceUpdateLocationSmbRouter } from './x-amz-target-fmrs-service-update-location-smb'
import { XAmzTargetFmrsServiceUpdateTaskRouter } from './x-amz-target-fmrs-service-update-task'
import { XAmzTargetFmrsServiceUpdateTaskExecutionRouter } from './x-amz-target-fmrs-service-update-task-execution'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetFmrsServiceCancelTaskExecution: XAmzTargetFmrsServiceCancelTaskExecutionRouter,
  XAmzTargetFmrsServiceCreateAgent: XAmzTargetFmrsServiceCreateAgentRouter,
  XAmzTargetFmrsServiceCreateLocationEfs: XAmzTargetFmrsServiceCreateLocationEfsRouter,
  XAmzTargetFmrsServiceCreateLocationFsxLustre: XAmzTargetFmrsServiceCreateLocationFsxLustreRouter,
  XAmzTargetFmrsServiceCreateLocationFsxOntap: XAmzTargetFmrsServiceCreateLocationFsxOntapRouter,
  XAmzTargetFmrsServiceCreateLocationFsxOpenZfs:
    XAmzTargetFmrsServiceCreateLocationFsxOpenZfsRouter,
  XAmzTargetFmrsServiceCreateLocationFsxWindows:
    XAmzTargetFmrsServiceCreateLocationFsxWindowsRouter,
  XAmzTargetFmrsServiceCreateLocationHdfs: XAmzTargetFmrsServiceCreateLocationHdfsRouter,
  XAmzTargetFmrsServiceCreateLocationNfs: XAmzTargetFmrsServiceCreateLocationNfsRouter,
  XAmzTargetFmrsServiceCreateLocationObjectStorage:
    XAmzTargetFmrsServiceCreateLocationObjectStorageRouter,
  XAmzTargetFmrsServiceCreateLocationS3: XAmzTargetFmrsServiceCreateLocationS3Router,
  XAmzTargetFmrsServiceCreateLocationSmb: XAmzTargetFmrsServiceCreateLocationSmbRouter,
  XAmzTargetFmrsServiceCreateTask: XAmzTargetFmrsServiceCreateTaskRouter,
  XAmzTargetFmrsServiceDeleteAgent: XAmzTargetFmrsServiceDeleteAgentRouter,
  XAmzTargetFmrsServiceDeleteLocation: XAmzTargetFmrsServiceDeleteLocationRouter,
  XAmzTargetFmrsServiceDeleteTask: XAmzTargetFmrsServiceDeleteTaskRouter,
  XAmzTargetFmrsServiceDescribeAgent: XAmzTargetFmrsServiceDescribeAgentRouter,
  XAmzTargetFmrsServiceDescribeLocationEfs: XAmzTargetFmrsServiceDescribeLocationEfsRouter,
  XAmzTargetFmrsServiceDescribeLocationFsxLustre:
    XAmzTargetFmrsServiceDescribeLocationFsxLustreRouter,
  XAmzTargetFmrsServiceDescribeLocationFsxOntap:
    XAmzTargetFmrsServiceDescribeLocationFsxOntapRouter,
  XAmzTargetFmrsServiceDescribeLocationFsxOpenZfs:
    XAmzTargetFmrsServiceDescribeLocationFsxOpenZfsRouter,
  XAmzTargetFmrsServiceDescribeLocationFsxWindows:
    XAmzTargetFmrsServiceDescribeLocationFsxWindowsRouter,
  XAmzTargetFmrsServiceDescribeLocationHdfs: XAmzTargetFmrsServiceDescribeLocationHdfsRouter,
  XAmzTargetFmrsServiceDescribeLocationNfs: XAmzTargetFmrsServiceDescribeLocationNfsRouter,
  XAmzTargetFmrsServiceDescribeLocationObjectStorage:
    XAmzTargetFmrsServiceDescribeLocationObjectStorageRouter,
  XAmzTargetFmrsServiceDescribeLocationS3: XAmzTargetFmrsServiceDescribeLocationS3Router,
  XAmzTargetFmrsServiceDescribeLocationSmb: XAmzTargetFmrsServiceDescribeLocationSmbRouter,
  XAmzTargetFmrsServiceDescribeTask: XAmzTargetFmrsServiceDescribeTaskRouter,
  XAmzTargetFmrsServiceDescribeTaskExecution: XAmzTargetFmrsServiceDescribeTaskExecutionRouter,
  XAmzTargetFmrsServiceListAgents: XAmzTargetFmrsServiceListAgentsRouter,
  XAmzTargetFmrsServiceListLocations: XAmzTargetFmrsServiceListLocationsRouter,
  XAmzTargetFmrsServiceListTagsForResource: XAmzTargetFmrsServiceListTagsForResourceRouter,
  XAmzTargetFmrsServiceListTaskExecutions: XAmzTargetFmrsServiceListTaskExecutionsRouter,
  XAmzTargetFmrsServiceListTasks: XAmzTargetFmrsServiceListTasksRouter,
  XAmzTargetFmrsServiceStartTaskExecution: XAmzTargetFmrsServiceStartTaskExecutionRouter,
  XAmzTargetFmrsServiceTagResource: XAmzTargetFmrsServiceTagResourceRouter,
  XAmzTargetFmrsServiceUntagResource: XAmzTargetFmrsServiceUntagResourceRouter,
  XAmzTargetFmrsServiceUpdateAgent: XAmzTargetFmrsServiceUpdateAgentRouter,
  XAmzTargetFmrsServiceUpdateLocationHdfs: XAmzTargetFmrsServiceUpdateLocationHdfsRouter,
  XAmzTargetFmrsServiceUpdateLocationNfs: XAmzTargetFmrsServiceUpdateLocationNfsRouter,
  XAmzTargetFmrsServiceUpdateLocationObjectStorage:
    XAmzTargetFmrsServiceUpdateLocationObjectStorageRouter,
  XAmzTargetFmrsServiceUpdateLocationSmb: XAmzTargetFmrsServiceUpdateLocationSmbRouter,
  XAmzTargetFmrsServiceUpdateTask: XAmzTargetFmrsServiceUpdateTaskRouter,
  XAmzTargetFmrsServiceUpdateTaskExecution: XAmzTargetFmrsServiceUpdateTaskExecutionRouter,
})
