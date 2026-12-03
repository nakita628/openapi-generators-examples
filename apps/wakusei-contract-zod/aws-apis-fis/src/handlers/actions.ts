import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionsId = os.getActionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActions = os.getActions.handler(async ({ input }) => { throw new Error('Not implemented') })
