import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnnouncements = os.getAnnouncements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnnouncements = os.postAnnouncements.handler(async ({ input }) => { throw new Error('Not implemented') })
