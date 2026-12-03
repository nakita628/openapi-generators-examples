import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnnotations = os.postAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsAccIdRgdId = os.getAnnotationsAccIdRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsCountAccIdIncludeChildren =
  os.getAnnotationsCountAccIdIncludeChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren =
  os.getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType =
  os.getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAnnotationsReferenceRefRgdId = os.getAnnotationsReferenceRefRgdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnnotationsRgdIdRgdId = os.getAnnotationsRgdIdRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsRgdIdRgdIdOntologyPrefix =
  os.getAnnotationsRgdIdRgdIdOntologyPrefix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsAccIdRgdId = os.getAnnotationsAccIdRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationsAccIdSpeciesTypeKeyIncludeChildren =
  os.getAnnotationsAccIdSpeciesTypeKeyIncludeChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
