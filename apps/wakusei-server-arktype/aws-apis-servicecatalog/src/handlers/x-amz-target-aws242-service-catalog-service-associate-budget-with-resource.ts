import { os } from '@orpc/server'
import {
  AssociateBudgetWithResourceInputSchema,
  AssociateBudgetWithResourceOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    description: 'Associates the specified budget with the specified resource.',
    successDescription: 'Success',
  })
  .input(AssociateBudgetWithResourceInputSchema)
  .output(AssociateBudgetWithResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
