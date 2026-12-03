import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSendAnimation = os.postSendAnimation.handler(async ({ input }) => { throw new Error('Not implemented') })
