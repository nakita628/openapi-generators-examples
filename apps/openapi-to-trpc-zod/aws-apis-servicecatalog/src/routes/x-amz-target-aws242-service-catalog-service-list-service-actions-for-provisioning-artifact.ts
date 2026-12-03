import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListServiceActionsForProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact: t.procedure
      .input(
        z.object({
          PageSize: z.string().exactOptional(),
          PageToken: z.string().exactOptional(),
          ProductId: z.intersection(
            IdSchema,
            z
              .any()
              .meta({
                description:
                  'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
