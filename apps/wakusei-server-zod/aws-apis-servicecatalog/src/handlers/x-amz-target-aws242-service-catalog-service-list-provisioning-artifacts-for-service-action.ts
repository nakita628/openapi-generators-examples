import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListProvisioningArtifactsForServiceActionOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
    description:
      'Lists all provisioning artifacts (also known as versions) for the specified self-service action.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      ServiceActionId: z.intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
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
  .output(ListProvisioningArtifactsForServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
