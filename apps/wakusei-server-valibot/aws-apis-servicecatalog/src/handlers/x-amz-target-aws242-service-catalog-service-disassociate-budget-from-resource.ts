import { os } from '@orpc/server'
import {
  DisassociateBudgetFromResourceInputSchema,
  DisassociateBudgetFromResourceOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    description: 'Disassociates the specified budget from the specified resource.',
    successDescription: 'Success',
  })
  .input(DisassociateBudgetFromResourceInputSchema)
  .output(DisassociateBudgetFromResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
