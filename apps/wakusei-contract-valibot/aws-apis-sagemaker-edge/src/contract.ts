import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        DeviceName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description(
            'The unique name of the device you want to get the configuration of active deployments from.',
          ),
        ),
        DeviceFleetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the fleet that the device belongs to.'),
        ),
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
      v.object({
        DeviceName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description(
            'The unique name of the device you want to get the registration status from.',
          ),
        ),
        DeviceFleetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the fleet that the device belongs to.'),
        ),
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
      v.object({
        AgentMetrics: v.optional(
          v.pipe(
            v.array(EdgeMetricSchema),
            v.description(
              'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
            ),
          ),
        ),
        Models: v.optional(
          v.pipe(
            v.array(ModelSchema),
            v.description('Returns a list of models deployed on the the device.'),
          ),
        ),
        AgentVersion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9\ \_\.]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('Returns the version of the agent.'),
        ),
        DeviceName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The unique name of the device.'),
        ),
        DeviceFleetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the fleet that the device belongs to.'),
        ),
        DeploymentResult: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DeploymentName: v.intersect([
                  EntityNameSchema,
                  v.pipe(v.any(), v.description('The name and unique ID of the deployment.')),
                ]),
                DeploymentStatus: v.intersect([
                  EntityNameSchema,
                  v.pipe(v.any(), v.description('Returns the bucket error code.')),
                ]),
                DeploymentStatusMessage: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Returns the detailed error message.')),
                ]),
                DeploymentStartTime: v.intersect([
                  TimestampSchema,
                  v.pipe(
                    v.any(),
                    v.description('The timestamp of when the deployment was started on the agent.'),
                  ),
                ]),
                DeploymentEndTime: v.intersect([
                  TimestampSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The timestamp of when the deployment was ended, and the agent got the deployment results.',
                    ),
                  ),
                ]),
                DeploymentModels: v.intersect([
                  DeploymentModelsSchema,
                  v.pipe(v.any(), v.description('Returns a list of models deployed on the agent.')),
                ]),
              }),
            ),
            v.description(
              'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
            ),
          ),
        ),
      }),
    ),
}
