import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceOwner: v.optional(
        v.intersect([
          ResourceOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCertificateAuthoritiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
