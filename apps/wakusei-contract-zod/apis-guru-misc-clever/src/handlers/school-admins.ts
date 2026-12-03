import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchoolAdmins = os.getSchoolAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolAdminsId = os.getSchoolAdminsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolAdminsIdSchools = os.getSchoolAdminsIdSchools.handler(async ({ input }) => { throw new Error('Not implemented') })
