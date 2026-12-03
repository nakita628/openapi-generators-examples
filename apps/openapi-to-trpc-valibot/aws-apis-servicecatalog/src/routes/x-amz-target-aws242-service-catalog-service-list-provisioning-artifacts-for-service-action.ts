import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
