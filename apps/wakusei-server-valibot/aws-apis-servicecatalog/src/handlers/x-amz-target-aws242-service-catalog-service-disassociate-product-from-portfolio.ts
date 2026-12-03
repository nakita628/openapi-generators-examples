import { os } from '@orpc/server'
import {
  DisassociateProductFromPortfolioInputSchema,
  DisassociateProductFromPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    description:
      '<p>Disassociates the specified product from the specified portfolio. </p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(DisassociateProductFromPortfolioInputSchema)
  .output(DisassociateProductFromPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
