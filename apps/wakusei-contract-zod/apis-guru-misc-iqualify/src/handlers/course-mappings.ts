import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCourseMappings = os.getCourseMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCourseMappingsExternalcourseExternalCourseId =
  os.getCourseMappingsExternalcourseExternalCourseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCourseMappingsOfferingId = os.getCourseMappingsOfferingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCourseMappingsOfferingIdExternalCourseId =
  os.putCourseMappingsOfferingIdExternalCourseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCourseMappingsOfferingIdExternalCourseId =
  os.deleteCourseMappingsOfferingIdExternalCourseId.handler(async ({ input }) => { throw new Error('Not implemented') })
