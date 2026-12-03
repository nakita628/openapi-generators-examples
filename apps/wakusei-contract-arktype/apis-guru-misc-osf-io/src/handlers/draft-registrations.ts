import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDraftRegistrations = os.getDraftRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDraftRegistrations = os.postDraftRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDraftRegistrationsDraftId = os.getDraftRegistrationsDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDraftRegistrationsDraftId = os.deleteDraftRegistrationsDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDraftRegistrationsDraftId = os.patchDraftRegistrationsDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDraftRegistrationsDraftIdContributors =
  os.getDraftRegistrationsDraftIdContributors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDraftRegistrationsDraftIdContributors =
  os.postDraftRegistrationsDraftIdContributors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDraftRegistrationsDraftIdContributorsUserId =
  os.getDraftRegistrationsDraftIdContributorsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDraftRegistrationsDraftIdInstitutions =
  os.getDraftRegistrationsDraftIdInstitutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDraftRegistrationsDraftIdSubjects = os.getDraftRegistrationsDraftIdSubjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
