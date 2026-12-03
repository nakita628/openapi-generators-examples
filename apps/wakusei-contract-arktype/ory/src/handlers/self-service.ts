import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSelfServiceErrors = os.getSelfServiceErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfServiceFedCmParameters = os.getSelfServiceFedCmParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfServiceFedCmToken = os.postSelfServiceFedCmToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfServiceLogin = os.postSelfServiceLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfServiceLoginApi = os.getSelfServiceLoginApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfServiceLoginBrowser = os.getSelfServiceLoginBrowser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceLoginFlows = os.getSelfServiceLoginFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfServiceLoginTest = os.deleteSelfServiceLoginTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceLogout = os.getSelfServiceLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfServiceLogoutApi = os.deleteSelfServiceLogoutApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceLogoutBrowser = os.getSelfServiceLogoutBrowser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfServiceRecovery = os.postSelfServiceRecovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfServiceRecoveryApi = os.getSelfServiceRecoveryApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceRecoveryBrowser = os.getSelfServiceRecoveryBrowser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceRecoveryFlows = os.getSelfServiceRecoveryFlows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfServiceRegistration = os.postSelfServiceRegistration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceRegistrationApi = os.getSelfServiceRegistrationApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceRegistrationBrowser = os.getSelfServiceRegistrationBrowser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceRegistrationFlows = os.getSelfServiceRegistrationFlows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfServiceSettings = os.postSelfServiceSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfServiceSettingsApi = os.getSelfServiceSettingsApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceSettingsBrowser = os.getSelfServiceSettingsBrowser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceSettingsFlows = os.getSelfServiceSettingsFlows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfServiceVerification = os.postSelfServiceVerification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceVerificationApi = os.getSelfServiceVerificationApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceVerificationBrowser = os.getSelfServiceVerificationBrowser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfServiceVerificationFlows = os.getSelfServiceVerificationFlows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
