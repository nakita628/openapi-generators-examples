import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScrapers = os.getScrapers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScrapers = os.postScrapers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScrapersScraperTargetID = os.getScrapersScraperTargetID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScrapersScraperTargetID = os.deleteScrapersScraperTargetID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchScrapersScraperTargetID = os.patchScrapersScraperTargetID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScrapersScraperTargetIDLabels = os.getScrapersScraperTargetIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScrapersScraperTargetIDLabels = os.postScrapersScraperTargetIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScrapersScraperTargetIDLabelsLabelID =
  os.deleteScrapersScraperTargetIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScrapersScraperTargetIDMembers = os.getScrapersScraperTargetIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScrapersScraperTargetIDMembers = os.postScrapersScraperTargetIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScrapersScraperTargetIDMembersUserID =
  os.deleteScrapersScraperTargetIDMembersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScrapersScraperTargetIDOwners = os.getScrapersScraperTargetIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScrapersScraperTargetIDOwners = os.postScrapersScraperTargetIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScrapersScraperTargetIDOwnersUserID =
  os.deleteScrapersScraperTargetIDOwnersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
