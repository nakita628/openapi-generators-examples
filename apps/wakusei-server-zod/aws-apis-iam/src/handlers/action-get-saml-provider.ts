import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetSAMLProvider = os
  .route({
    method: 'GET',
    path: '/#Action=GetSAMLProvider',
    description:
      '<p>Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SAMLProviderArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        }),
      Action: z.literal('GetSAMLProvider'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSAMLProvider = os
  .route({
    method: 'POST',
    path: '/#Action=GetSAMLProvider',
    description:
      '<p>Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetSAMLProvider'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
