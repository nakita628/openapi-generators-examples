import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrackingCategories = os.getTrackingCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTrackingCategories = os.putTrackingCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrackingCategoriesTrackingCategoryID =
  os.getTrackingCategoriesTrackingCategoryID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrackingCategoriesTrackingCategoryID =
  os.postTrackingCategoriesTrackingCategoryID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTrackingCategoriesTrackingCategoryID =
  os.deleteTrackingCategoriesTrackingCategoryID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTrackingCategoriesTrackingCategoryIDOptions =
  os.putTrackingCategoriesTrackingCategoryIDOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID =
  os.postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID =
  os.deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
