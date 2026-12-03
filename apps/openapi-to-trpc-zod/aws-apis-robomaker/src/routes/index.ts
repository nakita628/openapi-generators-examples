import { initTRPC } from '@trpc/server'
import { batchDeleteWorldsRouter } from './batch-delete-worlds'
import { batchDescribeSimulationJobRouter } from './batch-describe-simulation-job'
import { cancelDeploymentJobRouter } from './cancel-deployment-job'
import { cancelSimulationJobRouter } from './cancel-simulation-job'
import { cancelSimulationJobBatchRouter } from './cancel-simulation-job-batch'
import { cancelWorldExportJobRouter } from './cancel-world-export-job'
import { cancelWorldGenerationJobRouter } from './cancel-world-generation-job'
import { createDeploymentJobRouter } from './create-deployment-job'
import { createFleetRouter } from './create-fleet'
import { createRobotRouter } from './create-robot'
import { createRobotApplicationRouter } from './create-robot-application'
import { createRobotApplicationVersionRouter } from './create-robot-application-version'
import { createSimulationApplicationRouter } from './create-simulation-application'
import { createSimulationApplicationVersionRouter } from './create-simulation-application-version'
import { createSimulationJobRouter } from './create-simulation-job'
import { createWorldExportJobRouter } from './create-world-export-job'
import { createWorldGenerationJobRouter } from './create-world-generation-job'
import { createWorldTemplateRouter } from './create-world-template'
import { deleteFleetRouter } from './delete-fleet'
import { deleteRobotRouter } from './delete-robot'
import { deleteRobotApplicationRouter } from './delete-robot-application'
import { deleteSimulationApplicationRouter } from './delete-simulation-application'
import { deleteWorldTemplateRouter } from './delete-world-template'
import { deregisterRobotRouter } from './deregister-robot'
import { describeDeploymentJobRouter } from './describe-deployment-job'
import { describeFleetRouter } from './describe-fleet'
import { describeRobotRouter } from './describe-robot'
import { describeRobotApplicationRouter } from './describe-robot-application'
import { describeSimulationApplicationRouter } from './describe-simulation-application'
import { describeSimulationJobRouter } from './describe-simulation-job'
import { describeSimulationJobBatchRouter } from './describe-simulation-job-batch'
import { describeWorldRouter } from './describe-world'
import { describeWorldExportJobRouter } from './describe-world-export-job'
import { describeWorldGenerationJobRouter } from './describe-world-generation-job'
import { describeWorldTemplateRouter } from './describe-world-template'
import { getWorldTemplateBodyRouter } from './get-world-template-body'
import { listDeploymentJobsRouter } from './list-deployment-jobs'
import { listFleetsRouter } from './list-fleets'
import { listRobotApplicationsRouter } from './list-robot-applications'
import { listRobotsRouter } from './list-robots'
import { listSimulationApplicationsRouter } from './list-simulation-applications'
import { listSimulationJobBatchesRouter } from './list-simulation-job-batches'
import { listSimulationJobsRouter } from './list-simulation-jobs'
import { tagsRouter } from './tags'
import { listWorldExportJobsRouter } from './list-world-export-jobs'
import { listWorldGenerationJobsRouter } from './list-world-generation-jobs'
import { listWorldTemplatesRouter } from './list-world-templates'
import { listWorldsRouter } from './list-worlds'
import { registerRobotRouter } from './register-robot'
import { restartSimulationJobRouter } from './restart-simulation-job'
import { startSimulationJobBatchRouter } from './start-simulation-job-batch'
import { syncDeploymentJobRouter } from './sync-deployment-job'
import { updateRobotApplicationRouter } from './update-robot-application'
import { updateSimulationApplicationRouter } from './update-simulation-application'
import { updateWorldTemplateRouter } from './update-world-template'

const t = initTRPC.create()

export const appRouter = t.router({
  batchDeleteWorlds: batchDeleteWorldsRouter,
  batchDescribeSimulationJob: batchDescribeSimulationJobRouter,
  cancelDeploymentJob: cancelDeploymentJobRouter,
  cancelSimulationJob: cancelSimulationJobRouter,
  cancelSimulationJobBatch: cancelSimulationJobBatchRouter,
  cancelWorldExportJob: cancelWorldExportJobRouter,
  cancelWorldGenerationJob: cancelWorldGenerationJobRouter,
  createDeploymentJob: createDeploymentJobRouter,
  createFleet: createFleetRouter,
  createRobot: createRobotRouter,
  createRobotApplication: createRobotApplicationRouter,
  createRobotApplicationVersion: createRobotApplicationVersionRouter,
  createSimulationApplication: createSimulationApplicationRouter,
  createSimulationApplicationVersion: createSimulationApplicationVersionRouter,
  createSimulationJob: createSimulationJobRouter,
  createWorldExportJob: createWorldExportJobRouter,
  createWorldGenerationJob: createWorldGenerationJobRouter,
  createWorldTemplate: createWorldTemplateRouter,
  deleteFleet: deleteFleetRouter,
  deleteRobot: deleteRobotRouter,
  deleteRobotApplication: deleteRobotApplicationRouter,
  deleteSimulationApplication: deleteSimulationApplicationRouter,
  deleteWorldTemplate: deleteWorldTemplateRouter,
  deregisterRobot: deregisterRobotRouter,
  describeDeploymentJob: describeDeploymentJobRouter,
  describeFleet: describeFleetRouter,
  describeRobot: describeRobotRouter,
  describeRobotApplication: describeRobotApplicationRouter,
  describeSimulationApplication: describeSimulationApplicationRouter,
  describeSimulationJob: describeSimulationJobRouter,
  describeSimulationJobBatch: describeSimulationJobBatchRouter,
  describeWorld: describeWorldRouter,
  describeWorldExportJob: describeWorldExportJobRouter,
  describeWorldGenerationJob: describeWorldGenerationJobRouter,
  describeWorldTemplate: describeWorldTemplateRouter,
  getWorldTemplateBody: getWorldTemplateBodyRouter,
  listDeploymentJobs: listDeploymentJobsRouter,
  listFleets: listFleetsRouter,
  listRobotApplications: listRobotApplicationsRouter,
  listRobots: listRobotsRouter,
  listSimulationApplications: listSimulationApplicationsRouter,
  listSimulationJobBatches: listSimulationJobBatchesRouter,
  listSimulationJobs: listSimulationJobsRouter,
  tags: tagsRouter,
  listWorldExportJobs: listWorldExportJobsRouter,
  listWorldGenerationJobs: listWorldGenerationJobsRouter,
  listWorldTemplates: listWorldTemplatesRouter,
  listWorlds: listWorldsRouter,
  registerRobot: registerRobotRouter,
  restartSimulationJob: restartSimulationJobRouter,
  startSimulationJobBatch: startSimulationJobBatchRouter,
  syncDeploymentJob: syncDeploymentJobRouter,
  updateRobotApplication: updateRobotApplicationRouter,
  updateSimulationApplication: updateSimulationApplicationRouter,
  updateWorldTemplate: updateWorldTemplateRouter,
})
