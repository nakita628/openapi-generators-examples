import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListSAMLProviders = os
  .route({
    method: 'GET',
    path: '/#Action=ListSAMLProviders',
    description:
      '<p>Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see <a>GetSAMLProvider</a>.</p> <important> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListSAMLProviders'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListSAMLProviders = os
  .route({
    method: 'POST',
    path: '/#Action=ListSAMLProviders',
    description:
      '<p>Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see <a>GetSAMLProvider</a>.</p> <important> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListSAMLProviders'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
