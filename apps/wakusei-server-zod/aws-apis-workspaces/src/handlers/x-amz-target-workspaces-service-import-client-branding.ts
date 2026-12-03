import { os } from '@orpc/server'
import { ImportClientBrandingRequestSchema, ImportClientBrandingResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceImportClientBranding = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ImportClientBranding',
    description:
      "<p>Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you import client branding, the default branding experience for the specified platform type is replaced with the imported experience</p> <note> <ul> <li> <p>You must specify at least one platform type when importing client branding.</p> </li> <li> <p>You can import up to 6 MB of data with each request. If your request exceeds this limit, you can import client branding for different platform types using separate requests.</p> </li> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify only one parameter for each platform type, but not both.</p> </li> <li> <p>Imported data can take up to a minute to appear in the WorkSpaces client.</p> </li> </ul> </note>",
    successDescription: 'Success',
  })
  .input(ImportClientBrandingRequestSchema)
  .output(ImportClientBrandingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
