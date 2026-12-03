import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserImage = os.getUserImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserImage = os.postUserImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserImage = os.deleteUserImage.handler(async ({ input }) => { throw new Error('Not implemented') })
