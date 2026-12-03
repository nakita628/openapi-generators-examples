import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOnboardHello = os.getOnboardHello.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOnboardComplete = os.postOnboardComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
