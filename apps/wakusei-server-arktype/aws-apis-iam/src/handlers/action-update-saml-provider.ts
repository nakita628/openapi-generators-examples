import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateSAMLProvider = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateSAMLProvider',
    description:
      '<p>Updates the metadata document for an existing SAML provider resource object.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      SAMLMetadataDocument: type('string')
        .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
        ),
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: type("'UpdateSAMLProvider'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'UpdateSAMLProvider'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
