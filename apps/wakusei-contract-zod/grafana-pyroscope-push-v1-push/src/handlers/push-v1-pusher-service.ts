import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPushV1PusherServicePush = os.postPushV1PusherServicePush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
