import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchools = os.getSchools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolsId = os.getSchoolsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolsIdDistrict = os.getSchoolsIdDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolsIdSections = os.getSchoolsIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolsIdStudents = os.getSchoolsIdStudents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchoolsIdTeachers = os.getSchoolsIdTeachers.handler(async ({ input }) => { throw new Error('Not implemented') })
