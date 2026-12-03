import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsResponseSchema } from '../components'

export const postXAmzTargetACMPrivateCAListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.ListTags',
    description:
      'Lists the tags, if any, that are associated with your private CA or one that has been shared with you. Tags are labels that you can use to identify and organize your CAs. Each tag consists of a key and an optional value. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action to add one or more tags to your CA. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action to remove tags. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CertificateAuthorityArn: z.intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
          }),
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
