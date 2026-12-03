import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDeleteNotificationConfigurations = os.postDeleteNotificationConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
