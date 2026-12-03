import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAvatar = os.postAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAvatarItemId = os.getAvatarItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
