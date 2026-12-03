import { os } from '@orpc/server'
import { UpdateHITTypeOfHITRequestSchema, UpdateHITTypeOfHITResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
    description:
      ' The <code>UpdateHITTypeOfHIT</code> operation allows you to change the HITType properties of a HIT. This operation disassociates the HIT from its old HITType properties and associates it with the new HITType properties. The HIT takes on the properties of the new HITType in place of the old ones. ',
    successDescription: 'Success',
  })
  .input(UpdateHITTypeOfHITRequestSchema)
  .output(UpdateHITTypeOfHITResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
