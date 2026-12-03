import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCertificateAuthoritiesResponseSchema, ResourceOwnerSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAListCertificateAuthoritiesRouter = t.router({
  postXAmzTargetACMPrivateCAListCertificateAuthorities: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceOwner: z
          .intersection(
            ResourceOwnerSchema,
            z
              .any()
              .meta({
                description:
                  'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCertificateAuthoritiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
