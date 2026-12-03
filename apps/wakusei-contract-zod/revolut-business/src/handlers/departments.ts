import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDepartments = os.getDepartments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDepartments = os.postDepartments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDepartmentsDepartmentId = os.getDepartmentsDepartmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDepartmentsDepartmentId = os.deleteDepartmentsDepartmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDepartmentsDepartmentId = os.patchDepartmentsDepartmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
