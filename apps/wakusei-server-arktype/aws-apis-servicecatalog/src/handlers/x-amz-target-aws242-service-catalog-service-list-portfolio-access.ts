import { os } from '@orpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, IdSchema, ListPortfolioAccessOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
    description:
      '<p>Lists the account IDs that have access to the specified portfolio.</p> <p>A delegated admin can list the accounts that have access to the shared portfolio. Note that if a delegated admin is de-registered, they can no longer perform this operation.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
      PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
      'OrganizationParentId?': type(IdSchema).and(
        type('unknown').describe(
          'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
        ),
      ),
    }),
  )
  .output(ListPortfolioAccessOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
