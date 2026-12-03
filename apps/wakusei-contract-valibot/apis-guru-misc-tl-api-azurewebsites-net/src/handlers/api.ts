import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiArticle = os.postApiArticle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiArticle = os.putApiArticle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiArticle = os.deleteApiArticle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiArticleArticleGymDetails = os.putApiArticleArticleGymDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticleGetAddons = os.getApiArticleGetAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticleGymArticleArticleIdGymId =
  os.getApiArticleGymArticleArticleIdGymId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiArticleMeasureUnit = os.postApiArticleMeasureUnit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticleMeasureUnits = os.getApiArticleMeasureUnits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticleRevenueAccounts = os.getApiArticleRevenueAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticleSearch = os.getApiArticleSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiArticleUpdateStatus = os.putApiArticleUpdateStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticleArticleID = os.getApiArticleArticleID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthLogin = os.postApiAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiGymGymID = os.getApiGymGymID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMembership = os.getApiMembership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMembership = os.postApiMembership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPackage = os.getApiPackage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPackage = os.postApiPackage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiPackage = os.putApiPackage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiPackage = os.deleteApiPackage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPackageSearch = os.getApiPackageSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiPackageUpdateStatus = os.putApiPackageUpdateStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatus = os.getApiStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTest = os.getApiTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUser = os.getApiUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserRegisterUser = os.postApiUserRegisterUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUserUpdateuser = os.putApiUserUpdateuser.handler(async ({ input }) => { throw new Error('Not implemented') })
