import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      AcceptLanguage: z
        .intersection(
          AcceptLanguageSchema,
          z
            .any()
            .meta({
              description:
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            }),
        )
        .exactOptional(),
      PortfolioId: z.intersection(
        IdSchema,
        z.any().meta({ description: 'The portfolio identifier.' }),
      ),
      OrganizationParentId: z
        .intersection(
          IdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPortfolioAccessOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
