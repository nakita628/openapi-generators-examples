import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLeaveTypes = os.getLeaveTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLeaveTypes = os.postLeaveTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaveTypesLeaveTypeID = os.getLeaveTypesLeaveTypeID.handler(async ({ input }) => { throw new Error('Not implemented') })
