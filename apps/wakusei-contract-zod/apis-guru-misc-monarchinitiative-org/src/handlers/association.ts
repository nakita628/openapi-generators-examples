import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssociationBetweenSubjectObject = os.getAssociationBetweenSubjectObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationFindSubjectCategory = os.getAssociationFindSubjectCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationFindSubjectCategoryObjectCategory =
  os.getAssociationFindSubjectCategoryObjectCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationFromSubject = os.getAssociationFromSubject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationToObject = os.getAssociationToObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationTypeAssociationType = os.getAssociationTypeAssociationType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationId = os.getAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
