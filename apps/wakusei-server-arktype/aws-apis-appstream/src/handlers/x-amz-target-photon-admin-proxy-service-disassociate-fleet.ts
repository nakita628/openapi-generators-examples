import { os } from '@orpc/server'
import { DisassociateFleetRequestSchema, DisassociateFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDisassociateFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
    description: 'Disassociates the specified fleet from the specified stack.',
    successDescription: 'Success',
  })
  .input(DisassociateFleetRequestSchema)
  .output(DisassociateFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
