import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLifecycleIterations = os.postLifecycleIterations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleIterationsLatestContentTypeObjectId =
  os.getLifecycleIterationsLatestContentTypeObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleIterationsOpen = os.getLifecycleIterationsOpen.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLifecycleReviews = os.postLifecycleReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleRules = os.getLifecycleRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLifecycleRules = os.postLifecycleRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleRulesId = os.getLifecycleRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLifecycleRulesId = os.putLifecycleRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLifecycleRulesId = os.deleteLifecycleRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLifecycleRulesId = os.patchLifecycleRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleUserExpirationRules = os.getLifecycleUserExpirationRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLifecycleUserExpirationRules = os.postLifecycleUserExpirationRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLifecycleUserExpirationRulesId = os.getLifecycleUserExpirationRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLifecycleUserExpirationRulesId = os.putLifecycleUserExpirationRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLifecycleUserExpirationRulesId = os.deleteLifecycleUserExpirationRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchLifecycleUserExpirationRulesId = os.patchLifecycleUserExpirationRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLifecycleUserExpirationRulesIdPreview =
  os.getLifecycleUserExpirationRulesIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLifecycleUserExpirationRulesIdPreview =
  os.postLifecycleUserExpirationRulesIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleUserExpirationRulesIdUsedBy =
  os.getLifecycleUserExpirationRulesIdUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLifecycleUserOffboarding = os.getLifecycleUserOffboarding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLifecycleUserOffboarding = os.postLifecycleUserOffboarding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLifecycleUserOffboardingId = os.getLifecycleUserOffboardingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLifecycleUserOffboardingId = os.deleteLifecycleUserOffboardingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
