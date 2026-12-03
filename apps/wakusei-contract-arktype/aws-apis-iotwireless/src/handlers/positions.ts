import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPositionsResourceIdentifierResourceType =
  os.getPositionsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPositionsResourceIdentifierResourceType =
  os.patchPositionsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
