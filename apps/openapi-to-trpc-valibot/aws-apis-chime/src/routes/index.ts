import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { voiceConnectorsRouter } from './voice-connectors'
import { voiceConnectorGroupsRouter } from './voice-connector-groups'
import { meetingsRouter } from './meetings'
import { channelsRouter } from './channels'
import { phoneNumbersOperationBatchDeleteRouter } from './phone-numbers-operation-batch-delete'
import { phoneNumbersOperationBatchUpdateRouter } from './phone-numbers-operation-batch-update'
import { appInstancesRouter } from './app-instances'
import { appInstanceUsersRouter } from './app-instance-users'
import { mediaCapturePipelinesRouter } from './media-capture-pipelines'
import { meetingsOperationCreateAttendeesRouter } from './meetings-operation-create-attendees'
import { phoneNumberOrdersRouter } from './phone-number-orders'
import { sipMediaApplicationsRouter } from './sip-media-applications'
import { sipRulesRouter } from './sip-rules'
import { phoneNumbersRouter } from './phone-numbers'
import { settingsRouter } from './settings'
import { endpointsRouter } from './endpoints'
import { appInstanceUsersAppInstanceArnRouter } from './app-instance-users-app-instance-arn'
import { channelsScopeAppInstanceUserMembershipsRouter } from './channels-scope-app-instance-user-memberships'
import { channelsAppInstanceArnRouter } from './channels-app-instance-arn'
import { channelsScopeAppInstanceUserModeratedChannelsRouter } from './channels-scope-app-instance-user-moderated-channels'
import { phoneNumberCountriesProductTypeRouter } from './phone-number-countries-product-type'
import { tagsArnRouter } from './tags-arn'
import { searchTypePhoneNumbersRouter } from './search-type-phone-numbers'
import { tagsOperationTagResourceRouter } from './tags-operation-tag-resource'
import { tagsOperationUntagResourceRouter } from './tags-operation-untag-resource'
import { emergencyCallingRouter } from './emergency-calling'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  voiceConnectors: voiceConnectorsRouter,
  voiceConnectorGroups: voiceConnectorGroupsRouter,
  meetings: meetingsRouter,
  channels: channelsRouter,
  phoneNumbersOperationBatchDelete: phoneNumbersOperationBatchDeleteRouter,
  phoneNumbersOperationBatchUpdate: phoneNumbersOperationBatchUpdateRouter,
  appInstances: appInstancesRouter,
  appInstanceUsers: appInstanceUsersRouter,
  mediaCapturePipelines: mediaCapturePipelinesRouter,
  meetingsOperationCreateAttendees: meetingsOperationCreateAttendeesRouter,
  phoneNumberOrders: phoneNumberOrdersRouter,
  sipMediaApplications: sipMediaApplicationsRouter,
  sipRules: sipRulesRouter,
  phoneNumbers: phoneNumbersRouter,
  settings: settingsRouter,
  endpoints: endpointsRouter,
  appInstanceUsersAppInstanceArn: appInstanceUsersAppInstanceArnRouter,
  channelsScopeAppInstanceUserMemberships: channelsScopeAppInstanceUserMembershipsRouter,
  channelsAppInstanceArn: channelsAppInstanceArnRouter,
  channelsScopeAppInstanceUserModeratedChannels:
    channelsScopeAppInstanceUserModeratedChannelsRouter,
  phoneNumberCountriesProductType: phoneNumberCountriesProductTypeRouter,
  tagsArn: tagsArnRouter,
  searchTypePhoneNumbers: searchTypePhoneNumbersRouter,
  tagsOperationTagResource: tagsOperationTagResourceRouter,
  tagsOperationUntagResource: tagsOperationUntagResourceRouter,
  emergencyCalling: emergencyCallingRouter,
})
