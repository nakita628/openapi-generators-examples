import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQueuesPlayMedia = os.postQueuesPlayMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueuesUpdateActivity = os.postQueuesUpdateActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
