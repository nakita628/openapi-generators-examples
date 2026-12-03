import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStaff = os.getStaff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStaffSearch = os.getStaffSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStaffSearch = os.postStaffSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
