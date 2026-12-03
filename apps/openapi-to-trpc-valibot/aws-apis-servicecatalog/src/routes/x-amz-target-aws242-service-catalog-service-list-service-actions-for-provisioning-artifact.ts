import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.object({
          PageSize: v.optional(v.string()),
          PageToken: v.optional(v.string()),
          ProductId: v.intersect([
            IdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
              ),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
