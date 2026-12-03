import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DeploymentModelsSchema,
  EdgeMetricSchema,
  EntityNameSchema,
  GetDeploymentsResultSchema,
  GetDeviceRegistrationResultSchema,
  ModelSchema,
  StringSchema,
  TimestampSchema,
} from './components'

export const contract = {
  postGetDeployments: oc
    .route({
      method: 'POST',
      path: '/GetDeployments',
      description: 'Use to get the active deployments from a device.',
      successDescription: 'Success',
    })
    .input(
      type({
        DeviceName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe(
            'The unique name of the device you want to get the configuration of active deployments from.',
          ),
        DeviceFleetName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the fleet that the device belongs to.'),
      }),
    )
    .output(GetDeploymentsResultSchema),
  postGetDeviceRegistration: oc
    .route({
      method: 'POST',
      path: '/GetDeviceRegistration',
      description: 'Use to check if a device is registered with SageMaker Edge Manager.',
      successDescription: 'Success',
    })
    .input(
      type({
        DeviceName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The unique name of the device you want to get the registration status from.'),
        DeviceFleetName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the fleet that the device belongs to.'),
      }),
    )
    .output(GetDeviceRegistrationResultSchema),
  postSendHeartbeat: oc
    .route({
      method: 'POST',
      path: '/SendHeartbeat',
      description: 'Use to get the current status of devices registered on SageMaker Edge Manager.',
      successDescription: 'Success',
    })
    .input(
      type({
        'AgentMetrics?': type(EdgeMetricSchema)
          .array()
          .describe(
            'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
          ),
        'Models?': type(ModelSchema)
          .array()
          .describe('Returns a list of models deployed on the the device.'),
        AgentVersion: type('string')
          .and(/[a-zA-Z0-9\ \_\.]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Returns the version of the agent.'),
        DeviceName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The unique name of the device.'),
        DeviceFleetName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the fleet that the device belongs to.'),
        'DeploymentResult?': type({
          'DeploymentName?': type(EntityNameSchema).and(
            type('unknown').describe('The name and unique ID of the deployment.'),
          ),
          'DeploymentStatus?': type(EntityNameSchema).and(
            type('unknown').describe('Returns the bucket error code.'),
          ),
          'DeploymentStatusMessage?': type(StringSchema).and(
            type('unknown').describe('Returns the detailed error message.'),
          ),
          'DeploymentStartTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The timestamp of when the deployment was started on the agent.',
            ),
          ),
          'DeploymentEndTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The timestamp of when the deployment was ended, and the agent got the deployment results.',
            ),
          ),
          'DeploymentModels?': type(DeploymentModelsSchema).and(
            type('unknown').describe('Returns a list of models deployed on the agent.'),
          ),
        }).describe(
          'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
        ),
      }),
    ),
}
