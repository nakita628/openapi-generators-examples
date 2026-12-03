import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  GetProvisionedProductOutputsOutputSchema,
  IdSchema,
  OutputKeysSchema,
  ProvisionedProductNameSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    description:
      'This API takes either a <code>ProvisonedProductId</code> or a <code>ProvisionedProductName</code>, along with a list of one or more output keys, and responds with the key/value pairs of those outputs.',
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
      ProvisionedProductId: z
        .intersection(
          IdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the provisioned product that you want the outputs from.',
            }),
        )
        .exactOptional(),
      ProvisionedProductName: z
        .intersection(
          ProvisionedProductNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the provisioned product that you want the outputs from.',
            }),
        )
        .exactOptional(),
      OutputKeys: z
        .intersection(
          OutputKeysSchema,
          z
            .any()
            .meta({
              description:
                'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetProvisionedProductOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
