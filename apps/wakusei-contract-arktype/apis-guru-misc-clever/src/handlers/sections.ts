import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSections = os.getSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSectionsId = os.getSectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSectionsIdDistrict = os.getSectionsIdDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSectionsIdSchool = os.getSectionsIdSchool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSectionsIdStudents = os.getSectionsIdStudents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSectionsIdTeacher = os.getSectionsIdTeacher.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSectionsIdTeachers = os.getSectionsIdTeachers.handler(async ({ input }) => { throw new Error('Not implemented') })
