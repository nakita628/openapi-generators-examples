import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1EmailConfigurationSets = os.getV1EmailConfigurationSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EmailConfigurationSets = os.postV1EmailConfigurationSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EmailConfigurationSetsConfigurationSetNameEventDestinations =
  os.getV1EmailConfigurationSetsConfigurationSetNameEventDestinations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1EmailConfigurationSetsConfigurationSetNameEventDestinations =
  os.postV1EmailConfigurationSetsConfigurationSetNameEventDestinations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1EmailDedicatedIpPools = os.getV1EmailDedicatedIpPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EmailDedicatedIpPools = os.postV1EmailDedicatedIpPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EmailDeliverabilityDashboardTest =
  os.postV1EmailDeliverabilityDashboardTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailIdentities = os.getV1EmailIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EmailIdentities = os.postV1EmailIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailConfigurationSetsConfigurationSetName =
  os.getV1EmailConfigurationSetsConfigurationSetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1EmailConfigurationSetsConfigurationSetName =
  os.deleteV1EmailConfigurationSetsConfigurationSetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os.putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os.deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1EmailDedicatedIpPoolsPoolName =
  os.deleteV1EmailDedicatedIpPoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailIdentitiesEmailIdentity = os.getV1EmailIdentitiesEmailIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1EmailIdentitiesEmailIdentity = os.deleteV1EmailIdentitiesEmailIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EmailAccount = os.getV1EmailAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames =
  os.getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1EmailDedicatedIpsIP = os.getV1EmailDedicatedIpsIP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailDedicatedIps = os.getV1EmailDedicatedIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailDeliverabilityDashboard = os.getV1EmailDeliverabilityDashboard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1EmailDeliverabilityDashboard = os.putV1EmailDeliverabilityDashboard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EmailDeliverabilityDashboardTestReportsReportId =
  os.getV1EmailDeliverabilityDashboardTestReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailDeliverabilityDashboardCampaignsCampaignId =
  os.getV1EmailDeliverabilityDashboardCampaignsCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDate =
  os.getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1EmailDeliverabilityDashboardTestReports =
  os.getV1EmailDeliverabilityDashboardTestReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate =
  os.getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1EmailTagsResourceArn = os.getV1EmailTagsResourceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1EmailAccountDedicatedIpsWarmup = os.putV1EmailAccountDedicatedIpsWarmup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1EmailAccountSending = os.putV1EmailAccountSending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptions =
  os.putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailConfigurationSetsConfigurationSetNameReputationOptions =
  os.putV1EmailConfigurationSetsConfigurationSetNameReputationOptions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1EmailConfigurationSetsConfigurationSetNameSending =
  os.putV1EmailConfigurationSetsConfigurationSetNameSending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailConfigurationSetsConfigurationSetNameTrackingOptions =
  os.putV1EmailConfigurationSetsConfigurationSetNameTrackingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailDedicatedIpsIPPool = os.putV1EmailDedicatedIpsIPPool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1EmailDedicatedIpsIPWarmup = os.putV1EmailDedicatedIpsIPWarmup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1EmailIdentitiesEmailIdentityDkim =
  os.putV1EmailIdentitiesEmailIdentityDkim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailIdentitiesEmailIdentityFeedback =
  os.putV1EmailIdentitiesEmailIdentityFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EmailIdentitiesEmailIdentityMailFrom =
  os.putV1EmailIdentitiesEmailIdentityMailFrom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EmailOutboundEmails = os.postV1EmailOutboundEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EmailTags = os.postV1EmailTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1EmailTagsResourceArnTagKeys = os.deleteV1EmailTagsResourceArnTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
