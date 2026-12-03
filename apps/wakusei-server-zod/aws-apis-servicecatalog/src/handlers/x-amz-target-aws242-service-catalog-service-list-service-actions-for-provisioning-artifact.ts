import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListServiceActionsForProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    description:
      'Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      ProductId: z.intersection(
        IdSchema,
        z
          .any()
          .meta({
            description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
          }),
      ),
      ProvisioningArtifactId: z.intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
          }),
      ),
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
    }),
  )
  .output(ListServiceActionsForProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
