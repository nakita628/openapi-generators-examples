import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCourses = os.getCourses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoursesContentId = os.getCoursesContentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoursesContentIdActivations = os.getCoursesContentIdActivations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCoursesContentIdMetadataCategory = os.putCoursesContentIdMetadataCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCoursesContentIdMetadataLevel = os.putCoursesContentIdMetadataLevel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCoursesContentIdMetadataTags = os.putCoursesContentIdMetadataTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCoursesContentIdMetadataTopic = os.putCoursesContentIdMetadataTopic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoursesContentIdPermissions = os.getCoursesContentIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoursesRootContentIdPermissionsUserEmail =
  os.postCoursesRootContentIdPermissionsUserEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
