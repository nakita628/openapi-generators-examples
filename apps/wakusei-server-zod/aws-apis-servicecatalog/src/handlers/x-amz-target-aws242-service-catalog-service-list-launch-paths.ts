import { os } from '@orpc/server'
import * as z from 'zod'
import { AcceptLanguageSchema, IdSchema, ListLaunchPathsOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
    description:
      '<p> Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. </p> <note> <p> When provisioning a product that\'s been added to a portfolio, you must grant your user, group, or role access to the portfolio. For more information, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html">Granting users access</a> in the <i>Service Catalog User Guide</i>. </p> </note>',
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
      ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    }),
  )
  .output(ListLaunchPathsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
