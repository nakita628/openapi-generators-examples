import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCertificateAuthoritiesResponseSchema, ResourceOwnerSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAListCertificateAuthoritiesRouter = t.router({
  postXAmzTargetACMPrivateCAListCertificateAuthorities: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ResourceOwner: v.intersect([
            ResourceOwnerSchema,
            v.pipe(
              v.any(),
              v.description(
                'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCertificateAuthoritiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
