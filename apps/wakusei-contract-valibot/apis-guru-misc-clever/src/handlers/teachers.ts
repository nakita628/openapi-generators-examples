import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeachers = os.getTeachers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeachersId = os.getTeachersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeachersIdDistrict = os.getTeachersIdDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeachersIdGradeLevels = os.getTeachersIdGradeLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeachersIdSchool = os.getTeachersIdSchool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeachersIdSections = os.getTeachersIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeachersIdStudents = os.getTeachersIdStudents.handler(async ({ input }) => { throw new Error('Not implemented') })
