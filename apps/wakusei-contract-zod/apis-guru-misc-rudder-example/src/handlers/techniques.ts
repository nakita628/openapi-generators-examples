import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTechniques = os.getTechniques.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTechniques = os.putTechniques.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesCategories = os.getTechniquesCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTechniquesReload = os.postTechniquesReload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesVersions = os.getTechniquesVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesTechniqueId = os.getTechniquesTechniqueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesTechniqueIdDirectives = os.getTechniquesTechniqueIdDirectives.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTechniquesTechniqueIdTechniqueVersion =
  os.getTechniquesTechniqueIdTechniqueVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTechniquesTechniqueIdTechniqueVersion =
  os.postTechniquesTechniqueIdTechniqueVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTechniquesTechniqueIdTechniqueVersion =
  os.deleteTechniquesTechniqueIdTechniqueVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesTechniqueIdTechniqueVersionDirectives =
  os.getTechniquesTechniqueIdTechniqueVersionDirectives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesTechniqueIdTechniqueVersionResources =
  os.getTechniquesTechniqueIdTechniqueVersionResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechniquesTechniqueIdTechniqueVersionRevisions =
  os.getTechniquesTechniqueIdTechniqueVersionRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
