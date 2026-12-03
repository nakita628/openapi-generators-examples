import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListProvisioningArtifactsForServiceActionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction: t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
