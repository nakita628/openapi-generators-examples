import { os } from '@orpc/server'
import { DeleteClientBrandingRequestSchema, DeleteClientBrandingResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDeleteClientBranding = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DeleteClientBranding',
    description:
      "<p>Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you delete your customized client branding, your login portal reverts to the default client branding.</p>",
    successDescription: 'Success',
  })
  .input(DeleteClientBrandingRequestSchema)
  .output(DeleteClientBrandingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
