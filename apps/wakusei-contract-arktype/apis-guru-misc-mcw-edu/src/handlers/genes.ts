import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGenesAffyIdAffyIdSpeciesTypeKey = os.getGenesAffyIdAffyIdSpeciesTypeKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGenesAliasAliasSymbolSpeciesTypeKey =
  os.getGenesAliasAliasSymbolSpeciesTypeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesAlleleRgdId = os.getGenesAlleleRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGenesAnnotation = os.postGenesAnnotation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesAnnotationAccId = os.getGenesAnnotationAccId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesAnnotationAccIdSpeciesTypeKey =
  os.getGenesAnnotationAccIdSpeciesTypeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesKeywordKeywordSpeciesTypeKey = os.getGenesKeywordKeywordSpeciesTypeKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGenesMapMapKey = os.getGenesMapMapKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesMappedChrStartStopMapKey = os.getGenesMappedChrStartStopMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGenesOrthologs = os.postGenesOrthologs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesOrthologsRgdId = os.getGenesOrthologsRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesRegionChrStartStopMapKey = os.getGenesRegionChrStartStopMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGenesSpeciesSpeciesTypeKey = os.getGenesSpeciesSpeciesTypeKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGenesChrStartStopMapKey = os.getGenesChrStartStopMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGenesRgdId = os.getGenesRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenesSymbolSpeciesTypeKey = os.getGenesSymbolSpeciesTypeKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
