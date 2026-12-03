import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateSAMLProvider = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateSAMLProvider',
    description:
      '<p>Updates the metadata document for an existing SAML provider resource object.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SAMLMetadataDocument: v.pipe(v.string(), v.minCodePoints(1000), v.maxCodePoints(10000000)),
      SAMLProviderArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ),
      Action: v.literal('UpdateSAMLProvider'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateSAMLProvider = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateSAMLProvider',
    description:
      '<p>Updates the metadata document for an existing SAML provider resource object.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('UpdateSAMLProvider'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
