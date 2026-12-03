import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListOpenIDConnectProviders = os
  .route({
    method: 'GET',
    path: '/#Action=ListOpenIDConnectProviders',
    description:
      '<p>Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an OIDC provider, see <a>GetOpenIDConnectProvider</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ListOpenIDConnectProviders'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListOpenIDConnectProviders = os
  .route({
    method: 'POST',
    path: '/#Action=ListOpenIDConnectProviders',
    description:
      '<p>Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an OIDC provider, see <a>GetOpenIDConnectProvider</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ListOpenIDConnectProviders'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
