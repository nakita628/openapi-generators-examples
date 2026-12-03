import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      ServiceActionId: type(IdSchema).and(
        type('unknown').describe(
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        ),
      ),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
    }),
  )
  .output(ListProvisioningArtifactsForServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
