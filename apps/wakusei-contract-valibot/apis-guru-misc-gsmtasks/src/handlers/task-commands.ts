import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskCommands = os.getTaskCommands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaskCommands = os.postTaskCommands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskCommandsId = os.getTaskCommandsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTaskCommandsId = os.putTaskCommandsId.handler(async ({ input }) => { throw new Error('Not implemented') })
