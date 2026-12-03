import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDeploymentsResultSchema } from '../components'

export const postGetDeployments = os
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
  .output(GetDeploymentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
