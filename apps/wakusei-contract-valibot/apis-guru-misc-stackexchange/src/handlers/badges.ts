import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBadges = os.getBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBadgesName = os.getBadgesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBadgesRecipients = os.getBadgesRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBadgesTags = os.getBadgesTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBadgesIds = os.getBadgesIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBadgesIdsRecipients = os.getBadgesIdsRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
