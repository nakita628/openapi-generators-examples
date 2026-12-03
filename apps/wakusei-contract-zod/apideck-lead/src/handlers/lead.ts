import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLeadLeads = os.getLeadLeads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLeadLeads = os.postLeadLeads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeadLeadsId = os.getLeadLeadsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLeadLeadsId = os.deleteLeadLeadsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLeadLeadsId = os.patchLeadLeadsId.handler(async ({ input }) => { throw new Error('Not implemented') })
