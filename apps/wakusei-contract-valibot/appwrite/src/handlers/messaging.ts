import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessagingMessages = os.getMessagingMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingMessagesEmail = os.postMessagingMessagesEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingMessagesEmailMessageId = os.patchMessagingMessagesEmailMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagingMessagesPush = os.postMessagingMessagesPush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingMessagesPushMessageId = os.patchMessagingMessagesPushMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagingMessagesSms = os.postMessagingMessagesSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMessagingMessagesSmsMessageId = os.patchMessagingMessagesSmsMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingMessagesMessageId = os.getMessagingMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMessagingMessagesMessageId = os.deleteMessagingMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingMessagesMessageIdLogs = os.getMessagingMessagesMessageIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingMessagesMessageIdTargets = os.getMessagingMessagesMessageIdTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingProviders = os.getMessagingProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersApns = os.postMessagingProvidersApns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersApnsProviderId =
  os.patchMessagingProvidersApnsProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersFcm = os.postMessagingProvidersFcm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersFcmProviderId = os.patchMessagingProvidersFcmProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagingProvidersMailgun = os.postMessagingProvidersMailgun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersMailgunProviderId =
  os.patchMessagingProvidersMailgunProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersMsg91 = os.postMessagingProvidersMsg91.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersMsg91ProviderId =
  os.patchMessagingProvidersMsg91ProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersSendgrid = os.postMessagingProvidersSendgrid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersSendgridProviderId =
  os.patchMessagingProvidersSendgridProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersSmtp = os.postMessagingProvidersSmtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersSmtpProviderId =
  os.patchMessagingProvidersSmtpProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersTelesign = os.postMessagingProvidersTelesign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersTelesignProviderId =
  os.patchMessagingProvidersTelesignProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersTextmagic = os.postMessagingProvidersTextmagic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersTextmagicProviderId =
  os.patchMessagingProvidersTextmagicProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersTwilio = os.postMessagingProvidersTwilio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersTwilioProviderId =
  os.patchMessagingProvidersTwilioProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProvidersVonage = os.postMessagingProvidersVonage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProvidersVonageProviderId =
  os.patchMessagingProvidersVonageProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagingProvidersProviderId = os.getMessagingProvidersProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMessagingProvidersProviderId = os.deleteMessagingProvidersProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingProvidersProviderIdLogs = os.getMessagingProvidersProviderIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingSubscribersSubscriberIdLogs =
  os.getMessagingSubscribersSubscriberIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagingTopics = os.getMessagingTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingTopics = os.postMessagingTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagingTopicsTopicId = os.getMessagingTopicsTopicId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMessagingTopicsTopicId = os.deleteMessagingTopicsTopicId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingTopicsTopicId = os.patchMessagingTopicsTopicId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingTopicsTopicIdLogs = os.getMessagingTopicsTopicIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingTopicsTopicIdSubscribers = os.getMessagingTopicsTopicIdSubscribers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagingTopicsTopicIdSubscribers =
  os.postMessagingTopicsTopicIdSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagingTopicsTopicIdSubscribersSubscriberId =
  os.getMessagingTopicsTopicIdSubscribersSubscriberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessagingTopicsTopicIdSubscribersSubscriberId =
  os.deleteMessagingTopicsTopicIdSubscribersSubscriberId.handler(async ({ input }) => { throw new Error('Not implemented') })
