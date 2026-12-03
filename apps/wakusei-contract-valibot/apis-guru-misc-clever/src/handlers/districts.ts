import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDistricts = os.getDistricts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsId = os.getDistrictsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsIdAdmins = os.getDistrictsIdAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsIdSchools = os.getDistrictsIdSchools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsIdSections = os.getDistrictsIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsIdStatus = os.getDistrictsIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsIdStudents = os.getDistrictsIdStudents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistrictsIdTeachers = os.getDistrictsIdTeachers.handler(async ({ input }) => { throw new Error('Not implemented') })
