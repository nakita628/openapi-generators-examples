import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCompanyAttendances = os.getCompanyAttendances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompanyAttendances = os.postCompanyAttendances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCompanyAttendancesId = os.deleteCompanyAttendancesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCompanyAttendancesId = os.patchCompanyAttendancesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCompanyEmployees = os.getCompanyEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompanyEmployees = os.postCompanyEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompanyEmployeesEmployeeId = os.getCompanyEmployeesEmployeeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCompanyEmployeesEmployeeIdProfilePictureWidth =
  os.getCompanyEmployeesEmployeeIdProfilePictureWidth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompanyTimeOffTypes = os.getCompanyTimeOffTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompanyTimeOffs = os.getCompanyTimeOffs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompanyTimeOffs = os.postCompanyTimeOffs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompanyTimeOffsId = os.getCompanyTimeOffsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCompanyTimeOffsId = os.deleteCompanyTimeOffsId.handler(async ({ input }) => { throw new Error('Not implemented') })
