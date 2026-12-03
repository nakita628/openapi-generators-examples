import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2AccountsMfaEnrollmentFinalize = os.postV2AccountsMfaEnrollmentFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsMfaEnrollmentStart = os.postV2AccountsMfaEnrollmentStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsMfaEnrollmentWithdraw = os.postV2AccountsMfaEnrollmentWithdraw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsMfaSignInFinalize = os.postV2AccountsMfaSignInFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsMfaSignInStart = os.postV2AccountsMfaSignInStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsPasskeyEnrollmentFinalize =
  os.postV2AccountsPasskeyEnrollmentFinalize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2AccountsPasskeyEnrollmentStart = os.postV2AccountsPasskeyEnrollmentStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsPasskeySignInFinalize = os.postV2AccountsPasskeySignInFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsPasskeySignInStart = os.postV2AccountsPasskeySignInStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AccountsRevokeToken = os.postV2AccountsRevokeToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DefaultSupportedIdps = os.getV2DefaultSupportedIdps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2RecaptchaConfig = os.getV2RecaptchaConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentDefaultSupportedIdpConfigs =
  os.getV2ParentDefaultSupportedIdpConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentDefaultSupportedIdpConfigs =
  os.postV2ParentDefaultSupportedIdpConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentInboundSamlConfigs = os.getV2ParentInboundSamlConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentInboundSamlConfigs = os.postV2ParentInboundSamlConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentOauthIdpConfigs = os.getV2ParentOauthIdpConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentOauthIdpConfigs = os.postV2ParentOauthIdpConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentTenants = os.getV2ParentTenants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentTenants = os.postV2ParentTenants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProjectIdentityPlatformInitializeAuth =
  os.postV2ProjectIdentityPlatformInitializeAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ResourceGetIamPolicy = os.postV2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceSetIamPolicy = os.postV2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceTestIamPermissions = os.postV2ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
