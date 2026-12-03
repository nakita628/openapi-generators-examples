import { os } from '@orpc/server'
import { OfflineVaultPolicySchema } from '../components'

export const getOfflineVaultPolicy = os
  .route({
    method: 'GET',
    path: '/offlineVault/policy',
    summary: 'Offline vault policy for the browser extension',
    description:
      'Whether the caller may keep an encrypted copy of their items on their computer, and within which limits. Always 200. A client erases its copy when allowed is false, and when retention_days.max elapses without a successful contact. The copy itself is read through item/inFolders and item/changes. Not counted as user activity.',
    successDescription: 'Policy',
  })
  .output(OfflineVaultPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
