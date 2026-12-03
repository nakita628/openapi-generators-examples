import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpeakers = os.getSpeakers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpeakers = os.postSpeakers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSpeakers = os.deleteSpeakers.handler(async ({ input }) => { throw new Error('Not implemented') })
