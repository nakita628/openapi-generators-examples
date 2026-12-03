import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSMigrationHubAssociateCreatedArtifactRouter } from './x-amz-target-aws-migration-hub-associate-created-artifact'
import { XAmzTargetAWSMigrationHubAssociateDiscoveredResourceRouter } from './x-amz-target-aws-migration-hub-associate-discovered-resource'
import { XAmzTargetAWSMigrationHubCreateProgressUpdateStreamRouter } from './x-amz-target-aws-migration-hub-create-progress-update-stream'
import { XAmzTargetAWSMigrationHubDeleteProgressUpdateStreamRouter } from './x-amz-target-aws-migration-hub-delete-progress-update-stream'
import { XAmzTargetAWSMigrationHubDescribeApplicationStateRouter } from './x-amz-target-aws-migration-hub-describe-application-state'
import { XAmzTargetAWSMigrationHubDescribeMigrationTaskRouter } from './x-amz-target-aws-migration-hub-describe-migration-task'
import { XAmzTargetAWSMigrationHubDisassociateCreatedArtifactRouter } from './x-amz-target-aws-migration-hub-disassociate-created-artifact'
import { XAmzTargetAWSMigrationHubDisassociateDiscoveredResourceRouter } from './x-amz-target-aws-migration-hub-disassociate-discovered-resource'
import { XAmzTargetAWSMigrationHubImportMigrationTaskRouter } from './x-amz-target-aws-migration-hub-import-migration-task'
import { XAmzTargetAWSMigrationHubListApplicationStatesRouter } from './x-amz-target-aws-migration-hub-list-application-states'
import { XAmzTargetAWSMigrationHubListCreatedArtifactsRouter } from './x-amz-target-aws-migration-hub-list-created-artifacts'
import { XAmzTargetAWSMigrationHubListDiscoveredResourcesRouter } from './x-amz-target-aws-migration-hub-list-discovered-resources'
import { XAmzTargetAWSMigrationHubListMigrationTasksRouter } from './x-amz-target-aws-migration-hub-list-migration-tasks'
import { XAmzTargetAWSMigrationHubListProgressUpdateStreamsRouter } from './x-amz-target-aws-migration-hub-list-progress-update-streams'
import { XAmzTargetAWSMigrationHubNotifyApplicationStateRouter } from './x-amz-target-aws-migration-hub-notify-application-state'
import { XAmzTargetAWSMigrationHubNotifyMigrationTaskStateRouter } from './x-amz-target-aws-migration-hub-notify-migration-task-state'
import { XAmzTargetAWSMigrationHubPutResourceAttributesRouter } from './x-amz-target-aws-migration-hub-put-resource-attributes'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSMigrationHubAssociateCreatedArtifact:
    XAmzTargetAWSMigrationHubAssociateCreatedArtifactRouter,
  XAmzTargetAWSMigrationHubAssociateDiscoveredResource:
    XAmzTargetAWSMigrationHubAssociateDiscoveredResourceRouter,
  XAmzTargetAWSMigrationHubCreateProgressUpdateStream:
    XAmzTargetAWSMigrationHubCreateProgressUpdateStreamRouter,
  XAmzTargetAWSMigrationHubDeleteProgressUpdateStream:
    XAmzTargetAWSMigrationHubDeleteProgressUpdateStreamRouter,
  XAmzTargetAWSMigrationHubDescribeApplicationState:
    XAmzTargetAWSMigrationHubDescribeApplicationStateRouter,
  XAmzTargetAWSMigrationHubDescribeMigrationTask:
    XAmzTargetAWSMigrationHubDescribeMigrationTaskRouter,
  XAmzTargetAWSMigrationHubDisassociateCreatedArtifact:
    XAmzTargetAWSMigrationHubDisassociateCreatedArtifactRouter,
  XAmzTargetAWSMigrationHubDisassociateDiscoveredResource:
    XAmzTargetAWSMigrationHubDisassociateDiscoveredResourceRouter,
  XAmzTargetAWSMigrationHubImportMigrationTask: XAmzTargetAWSMigrationHubImportMigrationTaskRouter,
  XAmzTargetAWSMigrationHubListApplicationStates:
    XAmzTargetAWSMigrationHubListApplicationStatesRouter,
  XAmzTargetAWSMigrationHubListCreatedArtifacts:
    XAmzTargetAWSMigrationHubListCreatedArtifactsRouter,
  XAmzTargetAWSMigrationHubListDiscoveredResources:
    XAmzTargetAWSMigrationHubListDiscoveredResourcesRouter,
  XAmzTargetAWSMigrationHubListMigrationTasks: XAmzTargetAWSMigrationHubListMigrationTasksRouter,
  XAmzTargetAWSMigrationHubListProgressUpdateStreams:
    XAmzTargetAWSMigrationHubListProgressUpdateStreamsRouter,
  XAmzTargetAWSMigrationHubNotifyApplicationState:
    XAmzTargetAWSMigrationHubNotifyApplicationStateRouter,
  XAmzTargetAWSMigrationHubNotifyMigrationTaskState:
    XAmzTargetAWSMigrationHubNotifyMigrationTaskStateRouter,
  XAmzTargetAWSMigrationHubPutResourceAttributes:
    XAmzTargetAWSMigrationHubPutResourceAttributesRouter,
})
