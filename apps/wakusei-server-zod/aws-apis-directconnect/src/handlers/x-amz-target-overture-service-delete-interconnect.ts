import { os } from '@orpc/server'
import { DeleteInterconnectRequestSchema, DeleteInterconnectResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceDeleteInterconnect = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteInterconnect',
    description:
      '<p>Deletes the specified interconnect.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteInterconnectRequestSchema)
  .output(DeleteInterconnectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
