import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
