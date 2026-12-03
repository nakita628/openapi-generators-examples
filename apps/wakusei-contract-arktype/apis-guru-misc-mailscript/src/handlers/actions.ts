import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActions = os.getActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActions = os.postActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putActionsAction = os.putActionsAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteActionsAction = os.deleteActionsAction.handler(async ({ input }) => { throw new Error('Not implemented') })
