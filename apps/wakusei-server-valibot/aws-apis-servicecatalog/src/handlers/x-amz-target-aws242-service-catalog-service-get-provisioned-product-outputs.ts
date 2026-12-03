import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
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
      ProvisionedProductId: v.optional(
        v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the provisioned product that you want the outputs from.',
            ),
          ),
        ]),
      ),
      ProvisionedProductName: v.optional(
        v.intersect([
          ProvisionedProductNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the provisioned product that you want the outputs from.'),
          ),
        ]),
      ),
      OutputKeys: v.optional(
        v.intersect([
          OutputKeysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetProvisionedProductOutputsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
