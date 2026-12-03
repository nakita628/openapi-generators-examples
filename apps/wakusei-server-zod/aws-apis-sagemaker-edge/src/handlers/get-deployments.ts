import { os } from '@orpc/server'
import * as z from 'zod'
import { GetDeploymentsResultSchema } from '../components'

export const postGetDeployments = os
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
  .output(GetDeploymentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
