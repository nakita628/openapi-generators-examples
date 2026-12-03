import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      ProductId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
        ),
      ]),
      ProvisioningArtifactId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
          ),
        ),
      ]),
      AcceptLanguage: v.optional(
        v.intersect([
          AcceptLanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListServiceActionsForProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
