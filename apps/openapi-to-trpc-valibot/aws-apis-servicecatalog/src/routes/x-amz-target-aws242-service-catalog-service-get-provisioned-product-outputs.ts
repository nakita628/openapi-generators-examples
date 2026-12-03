import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  GetProvisionedProductOutputsOutputSchema,
  IdSchema,
  OutputKeysSchema,
  ProvisionedProductNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          PageToken: v.string(),
          AcceptLanguage: v.intersect([
            AcceptLanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              ),
            ),
          ]),
          ProvisionedProductId: v.intersect([
            IdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifier of the provisioned product that you want the outputs from.',
              ),
            ),
          ]),
          ProvisionedProductName: v.intersect([
            ProvisionedProductNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the provisioned product that you want the outputs from.'),
            ),
          ]),
          OutputKeys: v.intersect([
            OutputKeysSchema,
            v.pipe(
              v.any(),
              v.description(
                'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(GetProvisionedProductOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
