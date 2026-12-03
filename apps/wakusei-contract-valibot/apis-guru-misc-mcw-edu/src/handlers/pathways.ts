import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPathwaysDiagramsSearchSearchString =
  os.getPathwaysDiagramsSearchSearchString.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPathwaysDiagramsForCategoryCategory =
  os.getPathwaysDiagramsForCategoryCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
