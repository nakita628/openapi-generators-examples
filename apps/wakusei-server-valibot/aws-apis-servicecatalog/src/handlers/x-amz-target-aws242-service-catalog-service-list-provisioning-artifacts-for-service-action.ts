import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      ServiceActionId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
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
  .output(ListProvisioningArtifactsForServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
