import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getThingTypesThingTypeName = os.getThingTypesThingTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postThingTypesThingTypeName = os.postThingTypesThingTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteThingTypesThingTypeName = os.deleteThingTypesThingTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postThingTypesThingTypeNameDeprecate = os.postThingTypesThingTypeNameDeprecate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getThingTypes = os.getThingTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
