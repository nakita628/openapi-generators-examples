import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSimCardGroupActions = os.getSimCardGroupActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimCardGroupActionsId = os.getSimCardGroupActionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
