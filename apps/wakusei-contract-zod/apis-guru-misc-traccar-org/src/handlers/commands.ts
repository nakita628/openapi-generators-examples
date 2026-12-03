import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommands = os.getCommands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommands = os.postCommands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandsSend = os.getCommandsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandsSend = os.postCommandsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandsTypes = os.getCommandsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCommandsId = os.putCommandsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommandsId = os.deleteCommandsId.handler(async ({ input }) => { throw new Error('Not implemented') })
