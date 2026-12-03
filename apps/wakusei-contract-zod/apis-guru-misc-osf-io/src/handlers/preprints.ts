import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPreprints = os.getPreprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPreprints = os.postPreprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintsPreprintId = os.getPreprintsPreprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPreprintsPreprintId = os.patchPreprintsPreprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintsPreprintIdBibliographicContributors =
  os.getPreprintsPreprintIdBibliographicContributors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintsPreprintIdCitation = os.getPreprintsPreprintIdCitation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPreprintsPreprintIdCitationStyleId =
  os.getPreprintsPreprintIdCitationStyleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintsPreprintIdContributors = os.getPreprintsPreprintIdContributors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPreprintsPreprintIdContributors = os.postPreprintsPreprintIdContributors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPreprintsPreprintIdContributorsUserId =
  os.getPreprintsPreprintIdContributorsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
