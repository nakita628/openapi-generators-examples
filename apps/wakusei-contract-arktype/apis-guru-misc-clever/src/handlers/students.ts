import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStudents = os.getStudents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudentsId = os.getStudentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudentsIdContacts = os.getStudentsIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudentsIdDistrict = os.getStudentsIdDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudentsIdSchool = os.getStudentsIdSchool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudentsIdSections = os.getStudentsIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudentsIdTeachers = os.getStudentsIdTeachers.handler(async ({ input }) => { throw new Error('Not implemented') })
