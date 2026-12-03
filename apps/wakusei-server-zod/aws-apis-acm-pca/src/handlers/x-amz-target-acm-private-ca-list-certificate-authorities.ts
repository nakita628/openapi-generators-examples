import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCertificateAuthoritiesResponseSchema, ResourceOwnerSchema } from '../components'

export const postXAmzTargetACMPrivateCAListCertificateAuthorities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
    description:
      'Lists the private certificate authorities that you created by using the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
