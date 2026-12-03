import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArchives = os.getArchives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArchivesImages = os.getArchivesImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArchivesImages = os.postArchivesImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArchivesImagesImageDigest = os.getArchivesImagesImageDigest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteArchivesImagesImageDigest = os.deleteArchivesImagesImageDigest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArchivesRules = os.getArchivesRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArchivesRules = os.postArchivesRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArchivesRulesRuleId = os.getArchivesRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteArchivesRulesRuleId = os.deleteArchivesRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
