import { initTRPC } from '@trpc/server'
import { contactsRouter } from './contacts'
import { districtAdminsRouter } from './district-admins'
import { districtsRouter } from './districts'
import { schoolAdminsRouter } from './school-admins'
import { schoolsRouter } from './schools'
import { sectionsRouter } from './sections'
import { studentsRouter } from './students'
import { teachersRouter } from './teachers'

const t = initTRPC.create()

export const appRouter = t.router({
  contacts: contactsRouter,
  districtAdmins: districtAdminsRouter,
  districts: districtsRouter,
  schoolAdmins: schoolAdminsRouter,
  schools: schoolsRouter,
  sections: sectionsRouter,
  students: studentsRouter,
  teachers: teachersRouter,
})
