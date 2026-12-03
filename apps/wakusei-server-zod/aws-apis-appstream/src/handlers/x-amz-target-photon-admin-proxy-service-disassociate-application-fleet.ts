import { os } from '@orpc/server'
import {
  DisassociateApplicationFleetRequestSchema,
  DisassociateApplicationFleetResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
    description: 'Disassociates the specified application from the fleet.',
    successDescription: 'Success',
  })
  .input(DisassociateApplicationFleetRequestSchema)
  .output(DisassociateApplicationFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
