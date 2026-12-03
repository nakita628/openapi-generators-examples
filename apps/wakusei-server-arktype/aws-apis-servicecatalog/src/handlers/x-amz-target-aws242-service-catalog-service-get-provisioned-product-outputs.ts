import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
      'ProvisionedProductId?': type(IdSchema).and(
        type('unknown').describe(
          'The identifier of the provisioned product that you want the outputs from.',
        ),
      ),
      'ProvisionedProductName?': type(ProvisionedProductNameSchema).and(
        type('unknown').describe(
          'The name of the provisioned product that you want the outputs from.',
        ),
      ),
      'OutputKeys?': type(OutputKeysSchema).and(
        type('unknown').describe(
          'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
        ),
      ),
    }),
  )
  .output(GetProvisionedProductOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
