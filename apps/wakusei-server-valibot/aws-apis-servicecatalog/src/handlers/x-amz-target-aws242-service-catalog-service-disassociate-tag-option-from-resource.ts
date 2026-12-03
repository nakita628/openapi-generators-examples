import { os } from '@orpc/server'
import {
  DisassociateTagOptionFromResourceInputSchema,
  DisassociateTagOptionFromResourceOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    description: 'Disassociates the specified TagOption from the specified resource.',
    successDescription: 'Success',
  })
  .input(DisassociateTagOptionFromResourceInputSchema)
  .output(DisassociateTagOptionFromResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
