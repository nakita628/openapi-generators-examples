import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        DeviceName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({
            description:
              'The unique name of the device you want to get the configuration of active deployments from.',
          }),
        DeviceFleetName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the fleet that the device belongs to.' }),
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
      z.object({
        DeviceName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({
            description:
              'The unique name of the device you want to get the registration status from.',
          }),
        DeviceFleetName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the fleet that the device belongs to.' }),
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
      z.object({
        AgentMetrics: z
          .array(EdgeMetricSchema)
          .meta({
            description:
              'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
          })
          .exactOptional(),
        Models: z
          .array(ModelSchema)
          .meta({ description: 'Returns a list of models deployed on the the device.' })
          .exactOptional(),
        AgentVersion: z
          .string()
          .regex(/[a-zA-Z0-9\ \_\.]+/)
          .min(1)
          .max(64)
          .meta({ description: 'Returns the version of the agent.' }),
        DeviceName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The unique name of the device.' }),
        DeviceFleetName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the fleet that the device belongs to.' }),
        DeploymentResult: z
          .object({
            DeploymentName: z
              .intersection(
                EntityNameSchema,
                z.any().meta({ description: 'The name and unique ID of the deployment.' }),
              )
              .exactOptional(),
            DeploymentStatus: z
              .intersection(
                EntityNameSchema,
                z.any().meta({ description: 'Returns the bucket error code.' }),
              )
              .exactOptional(),
            DeploymentStatusMessage: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'Returns the detailed error message.' }),
              )
              .exactOptional(),
            DeploymentStartTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description: 'The timestamp of when the deployment was started on the agent.',
                  }),
              )
              .exactOptional(),
            DeploymentEndTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The timestamp of when the deployment was ended, and the agent got the deployment results.',
                  }),
              )
              .exactOptional(),
            DeploymentModels: z
              .intersection(
                DeploymentModelsSchema,
                z.any().meta({ description: 'Returns a list of models deployed on the agent.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
          })
          .exactOptional(),
      }),
    ),
}
