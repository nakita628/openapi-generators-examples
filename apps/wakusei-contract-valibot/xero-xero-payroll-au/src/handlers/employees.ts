import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmployees = os.getEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmployees = os.postEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmployeesEmployeeID = os.getEmployeesEmployeeID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmployeesEmployeeID = os.postEmployeesEmployeeID.handler(async ({ input }) => { throw new Error('Not implemented') })
