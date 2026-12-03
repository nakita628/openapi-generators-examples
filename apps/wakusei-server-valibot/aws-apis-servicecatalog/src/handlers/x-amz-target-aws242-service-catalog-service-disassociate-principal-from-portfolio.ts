import { os } from '@orpc/server'
import {
  DisassociatePrincipalFromPortfolioInputSchema,
  DisassociatePrincipalFromPortfolioOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    description:
      '<p>Disassociates a previously associated principal ARN from a specified portfolio.</p> <p>The <code>PrincipalType</code> and <code>PrincipalARN</code> must match the <code>AssociatePrincipalWithPortfolio</code> call request details. For example, to disassociate an association created with a <code>PrincipalARN</code> of <code>PrincipalType</code> IAM you must use the <code>PrincipalType</code> IAM when calling <code>DisassociatePrincipalFromPortfolio</code>. </p> <p>For portfolios that have been shared with principal name sharing enabled: after disassociating a principal, share recipient accounts will no longer be able to provision products in this portfolio using a role matching the name of the associated principal. </p>',
    successDescription: 'Success',
  })
  .input(DisassociatePrincipalFromPortfolioInputSchema)
  .output(DisassociatePrincipalFromPortfolioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
