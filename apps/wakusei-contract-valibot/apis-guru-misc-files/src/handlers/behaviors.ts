import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBehaviors = os.getBehaviors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBehaviors = os.postBehaviors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBehaviorsFoldersPath = os.getBehaviorsFoldersPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBehaviorsWebhookTest = os.postBehaviorsWebhookTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBehaviorsId = os.getBehaviorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBehaviorsId = os.deleteBehaviorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBehaviorsId = os.patchBehaviorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
