import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommands = os.getCommands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommands = os.postCommands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandsName = os.getCommandsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCommandsName = os.putCommandsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommandsName = os.deleteCommandsName.handler(async ({ input }) => { throw new Error('Not implemented') })
