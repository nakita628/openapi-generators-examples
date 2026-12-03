import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putV1beta2Name = os.putV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ProjectSubscriptions = os.getV1beta2ProjectSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2ProjectTopics = os.getV1beta2ProjectTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ResourceGetIamPolicy = os.getV1beta2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ResourceSetIamPolicy = os.postV1beta2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ResourceTestIamPermissions =
  os.postV1beta2ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2Subscription = os.getV1beta2Subscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta2Subscription = os.deleteV1beta2Subscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2SubscriptionAcknowledge = os.postV1beta2SubscriptionAcknowledge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2SubscriptionModifyAckDeadline =
  os.postV1beta2SubscriptionModifyAckDeadline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2SubscriptionModifyPushConfig =
  os.postV1beta2SubscriptionModifyPushConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2SubscriptionPull = os.postV1beta2SubscriptionPull.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2Topic = os.getV1beta2Topic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta2Topic = os.deleteV1beta2Topic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2TopicSubscriptions = os.getV1beta2TopicSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2TopicPublish = os.postV1beta2TopicPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
