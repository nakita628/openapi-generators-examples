import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamwork = os.getTeamwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTeamwork = os.patchTeamwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamworkMicrosoftGraphSendActivityNotificationToRecipients =
  os.postTeamworkMicrosoftGraphSendActivityNotificationToRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamworkWorkforceIntegrations = os.getTeamworkWorkforceIntegrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamworkWorkforceIntegrations = os.postTeamworkWorkforceIntegrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamworkWorkforceIntegrationsCount =
  os.getTeamworkWorkforceIntegrationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamworkWorkforceIntegrationsWorkforceIntegrationId =
  os.getTeamworkWorkforceIntegrationsWorkforceIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId =
  os.deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTeamworkWorkforceIntegrationsWorkforceIntegrationId =
  os.patchTeamworkWorkforceIntegrationsWorkforceIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
