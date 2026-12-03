import { initTRPC } from '@trpc/server'
import { XAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesRouter } from './x-amz-target-code-deploy20141006-add-tags-to-on-premises-instances'
import { XAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsRouter } from './x-amz-target-code-deploy20141006-batch-get-application-revisions'
import { XAmzTargetCodeDeploy20141006BatchGetApplicationsRouter } from './x-amz-target-code-deploy20141006-batch-get-applications'
import { XAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsRouter } from './x-amz-target-code-deploy20141006-batch-get-deployment-groups'
import { XAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesRouter } from './x-amz-target-code-deploy20141006-batch-get-deployment-instances'
import { XAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsRouter } from './x-amz-target-code-deploy20141006-batch-get-deployment-targets'
import { XAmzTargetCodeDeploy20141006BatchGetDeploymentsRouter } from './x-amz-target-code-deploy20141006-batch-get-deployments'
import { XAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesRouter } from './x-amz-target-code-deploy20141006-batch-get-on-premises-instances'
import { XAmzTargetCodeDeploy20141006ContinueDeploymentRouter } from './x-amz-target-code-deploy20141006-continue-deployment'
import { XAmzTargetCodeDeploy20141006CreateApplicationRouter } from './x-amz-target-code-deploy20141006-create-application'
import { XAmzTargetCodeDeploy20141006CreateDeploymentRouter } from './x-amz-target-code-deploy20141006-create-deployment'
import { XAmzTargetCodeDeploy20141006CreateDeploymentConfigRouter } from './x-amz-target-code-deploy20141006-create-deployment-config'
import { XAmzTargetCodeDeploy20141006CreateDeploymentGroupRouter } from './x-amz-target-code-deploy20141006-create-deployment-group'
import { XAmzTargetCodeDeploy20141006DeleteApplicationRouter } from './x-amz-target-code-deploy20141006-delete-application'
import { XAmzTargetCodeDeploy20141006DeleteDeploymentConfigRouter } from './x-amz-target-code-deploy20141006-delete-deployment-config'
import { XAmzTargetCodeDeploy20141006DeleteDeploymentGroupRouter } from './x-amz-target-code-deploy20141006-delete-deployment-group'
import { XAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenRouter } from './x-amz-target-code-deploy20141006-delete-git-hub-account-token'
import { XAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdRouter } from './x-amz-target-code-deploy20141006-delete-resources-by-external-id'
import { XAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceRouter } from './x-amz-target-code-deploy20141006-deregister-on-premises-instance'
import { XAmzTargetCodeDeploy20141006GetApplicationRouter } from './x-amz-target-code-deploy20141006-get-application'
import { XAmzTargetCodeDeploy20141006GetApplicationRevisionRouter } from './x-amz-target-code-deploy20141006-get-application-revision'
import { XAmzTargetCodeDeploy20141006GetDeploymentRouter } from './x-amz-target-code-deploy20141006-get-deployment'
import { XAmzTargetCodeDeploy20141006GetDeploymentConfigRouter } from './x-amz-target-code-deploy20141006-get-deployment-config'
import { XAmzTargetCodeDeploy20141006GetDeploymentGroupRouter } from './x-amz-target-code-deploy20141006-get-deployment-group'
import { XAmzTargetCodeDeploy20141006GetDeploymentInstanceRouter } from './x-amz-target-code-deploy20141006-get-deployment-instance'
import { XAmzTargetCodeDeploy20141006GetDeploymentTargetRouter } from './x-amz-target-code-deploy20141006-get-deployment-target'
import { XAmzTargetCodeDeploy20141006GetOnPremisesInstanceRouter } from './x-amz-target-code-deploy20141006-get-on-premises-instance'
import { XAmzTargetCodeDeploy20141006ListApplicationRevisionsRouter } from './x-amz-target-code-deploy20141006-list-application-revisions'
import { XAmzTargetCodeDeploy20141006ListApplicationsRouter } from './x-amz-target-code-deploy20141006-list-applications'
import { XAmzTargetCodeDeploy20141006ListDeploymentConfigsRouter } from './x-amz-target-code-deploy20141006-list-deployment-configs'
import { XAmzTargetCodeDeploy20141006ListDeploymentGroupsRouter } from './x-amz-target-code-deploy20141006-list-deployment-groups'
import { XAmzTargetCodeDeploy20141006ListDeploymentInstancesRouter } from './x-amz-target-code-deploy20141006-list-deployment-instances'
import { XAmzTargetCodeDeploy20141006ListDeploymentTargetsRouter } from './x-amz-target-code-deploy20141006-list-deployment-targets'
import { XAmzTargetCodeDeploy20141006ListDeploymentsRouter } from './x-amz-target-code-deploy20141006-list-deployments'
import { XAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesRouter } from './x-amz-target-code-deploy20141006-list-git-hub-account-token-names'
import { XAmzTargetCodeDeploy20141006ListOnPremisesInstancesRouter } from './x-amz-target-code-deploy20141006-list-on-premises-instances'
import { XAmzTargetCodeDeploy20141006ListTagsForResourceRouter } from './x-amz-target-code-deploy20141006-list-tags-for-resource'
import { XAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusRouter } from './x-amz-target-code-deploy20141006-put-lifecycle-event-hook-execution-status'
import { XAmzTargetCodeDeploy20141006RegisterApplicationRevisionRouter } from './x-amz-target-code-deploy20141006-register-application-revision'
import { XAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceRouter } from './x-amz-target-code-deploy20141006-register-on-premises-instance'
import { XAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesRouter } from './x-amz-target-code-deploy20141006-remove-tags-from-on-premises-instances'
import { XAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationRouter } from './x-amz-target-code-deploy20141006-skip-wait-time-for-instance-termination'
import { XAmzTargetCodeDeploy20141006StopDeploymentRouter } from './x-amz-target-code-deploy20141006-stop-deployment'
import { XAmzTargetCodeDeploy20141006TagResourceRouter } from './x-amz-target-code-deploy20141006-tag-resource'
import { XAmzTargetCodeDeploy20141006UntagResourceRouter } from './x-amz-target-code-deploy20141006-untag-resource'
import { XAmzTargetCodeDeploy20141006UpdateApplicationRouter } from './x-amz-target-code-deploy20141006-update-application'
import { XAmzTargetCodeDeploy20141006UpdateDeploymentGroupRouter } from './x-amz-target-code-deploy20141006-update-deployment-group'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstances:
    XAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesRouter,
  XAmzTargetCodeDeploy20141006BatchGetApplicationRevisions:
    XAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsRouter,
  XAmzTargetCodeDeploy20141006BatchGetApplications:
    XAmzTargetCodeDeploy20141006BatchGetApplicationsRouter,
  XAmzTargetCodeDeploy20141006BatchGetDeploymentGroups:
    XAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsRouter,
  XAmzTargetCodeDeploy20141006BatchGetDeploymentInstances:
    XAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesRouter,
  XAmzTargetCodeDeploy20141006BatchGetDeploymentTargets:
    XAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsRouter,
  XAmzTargetCodeDeploy20141006BatchGetDeployments:
    XAmzTargetCodeDeploy20141006BatchGetDeploymentsRouter,
  XAmzTargetCodeDeploy20141006BatchGetOnPremisesInstances:
    XAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesRouter,
  XAmzTargetCodeDeploy20141006ContinueDeployment:
    XAmzTargetCodeDeploy20141006ContinueDeploymentRouter,
  XAmzTargetCodeDeploy20141006CreateApplication:
    XAmzTargetCodeDeploy20141006CreateApplicationRouter,
  XAmzTargetCodeDeploy20141006CreateDeployment: XAmzTargetCodeDeploy20141006CreateDeploymentRouter,
  XAmzTargetCodeDeploy20141006CreateDeploymentConfig:
    XAmzTargetCodeDeploy20141006CreateDeploymentConfigRouter,
  XAmzTargetCodeDeploy20141006CreateDeploymentGroup:
    XAmzTargetCodeDeploy20141006CreateDeploymentGroupRouter,
  XAmzTargetCodeDeploy20141006DeleteApplication:
    XAmzTargetCodeDeploy20141006DeleteApplicationRouter,
  XAmzTargetCodeDeploy20141006DeleteDeploymentConfig:
    XAmzTargetCodeDeploy20141006DeleteDeploymentConfigRouter,
  XAmzTargetCodeDeploy20141006DeleteDeploymentGroup:
    XAmzTargetCodeDeploy20141006DeleteDeploymentGroupRouter,
  XAmzTargetCodeDeploy20141006DeleteGitHubAccountToken:
    XAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenRouter,
  XAmzTargetCodeDeploy20141006DeleteResourcesByExternalId:
    XAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdRouter,
  XAmzTargetCodeDeploy20141006DeregisterOnPremisesInstance:
    XAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceRouter,
  XAmzTargetCodeDeploy20141006GetApplication: XAmzTargetCodeDeploy20141006GetApplicationRouter,
  XAmzTargetCodeDeploy20141006GetApplicationRevision:
    XAmzTargetCodeDeploy20141006GetApplicationRevisionRouter,
  XAmzTargetCodeDeploy20141006GetDeployment: XAmzTargetCodeDeploy20141006GetDeploymentRouter,
  XAmzTargetCodeDeploy20141006GetDeploymentConfig:
    XAmzTargetCodeDeploy20141006GetDeploymentConfigRouter,
  XAmzTargetCodeDeploy20141006GetDeploymentGroup:
    XAmzTargetCodeDeploy20141006GetDeploymentGroupRouter,
  XAmzTargetCodeDeploy20141006GetDeploymentInstance:
    XAmzTargetCodeDeploy20141006GetDeploymentInstanceRouter,
  XAmzTargetCodeDeploy20141006GetDeploymentTarget:
    XAmzTargetCodeDeploy20141006GetDeploymentTargetRouter,
  XAmzTargetCodeDeploy20141006GetOnPremisesInstance:
    XAmzTargetCodeDeploy20141006GetOnPremisesInstanceRouter,
  XAmzTargetCodeDeploy20141006ListApplicationRevisions:
    XAmzTargetCodeDeploy20141006ListApplicationRevisionsRouter,
  XAmzTargetCodeDeploy20141006ListApplications: XAmzTargetCodeDeploy20141006ListApplicationsRouter,
  XAmzTargetCodeDeploy20141006ListDeploymentConfigs:
    XAmzTargetCodeDeploy20141006ListDeploymentConfigsRouter,
  XAmzTargetCodeDeploy20141006ListDeploymentGroups:
    XAmzTargetCodeDeploy20141006ListDeploymentGroupsRouter,
  XAmzTargetCodeDeploy20141006ListDeploymentInstances:
    XAmzTargetCodeDeploy20141006ListDeploymentInstancesRouter,
  XAmzTargetCodeDeploy20141006ListDeploymentTargets:
    XAmzTargetCodeDeploy20141006ListDeploymentTargetsRouter,
  XAmzTargetCodeDeploy20141006ListDeployments: XAmzTargetCodeDeploy20141006ListDeploymentsRouter,
  XAmzTargetCodeDeploy20141006ListGitHubAccountTokenNames:
    XAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesRouter,
  XAmzTargetCodeDeploy20141006ListOnPremisesInstances:
    XAmzTargetCodeDeploy20141006ListOnPremisesInstancesRouter,
  XAmzTargetCodeDeploy20141006ListTagsForResource:
    XAmzTargetCodeDeploy20141006ListTagsForResourceRouter,
  XAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus:
    XAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusRouter,
  XAmzTargetCodeDeploy20141006RegisterApplicationRevision:
    XAmzTargetCodeDeploy20141006RegisterApplicationRevisionRouter,
  XAmzTargetCodeDeploy20141006RegisterOnPremisesInstance:
    XAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceRouter,
  XAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstances:
    XAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesRouter,
  XAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination:
    XAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationRouter,
  XAmzTargetCodeDeploy20141006StopDeployment: XAmzTargetCodeDeploy20141006StopDeploymentRouter,
  XAmzTargetCodeDeploy20141006TagResource: XAmzTargetCodeDeploy20141006TagResourceRouter,
  XAmzTargetCodeDeploy20141006UntagResource: XAmzTargetCodeDeploy20141006UntagResourceRouter,
  XAmzTargetCodeDeploy20141006UpdateApplication:
    XAmzTargetCodeDeploy20141006UpdateApplicationRouter,
  XAmzTargetCodeDeploy20141006UpdateDeploymentGroup:
    XAmzTargetCodeDeploy20141006UpdateDeploymentGroupRouter,
})
