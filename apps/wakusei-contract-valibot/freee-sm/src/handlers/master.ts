import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMasterBusinessPhases = os.getMasterBusinessPhases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMasterSalesProgressions = os.getMasterSalesProgressions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMasterItems = os.getMasterItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMasterDealLineTypes = os.getMasterDealLineTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMasterEmployees = os.getMasterEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMasterMembers = os.getMasterMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMasterCustomFieldsBusinessDefinitions =
  os.getMasterCustomFieldsBusinessDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
