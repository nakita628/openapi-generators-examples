import { os } from '@orpc/server'
import { SuccessResponseSchema, TmpChannelSubscriberSetRequestSchema } from '../components'

export const postTmpchannelSubscriberSet = os
  .route({
    method: 'POST',
    path: '/tmpchannel/subscriber_set',
    tags: ['Channel'],
    summary: 'Set Temporary Channel Subscribers | 设置临时频道订阅者',
    description:
      'Set subscribers for a temporary channel. This is an internal API used for cluster node communication to manage temporary channel subscriptions.\n\n**功能说明：**\n- 设置临时频道的订阅者\n- 这是内部API，用于集群节点间通信\n- 临时频道用于特殊场景，如临时群组或会话\n- 会自动创建和管理频道标签（tag）\n\n**注意：** 此接口主要用于系统内部调用，不建议外部直接使用。',
    successDescription: 'Temporary channel subscribers set successfully',
  })
  .input(TmpChannelSubscriberSetRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
