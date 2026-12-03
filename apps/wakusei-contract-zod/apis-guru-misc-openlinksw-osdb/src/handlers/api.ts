import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1ActionsServiceId = os.getApiV1ActionsServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ActionsServiceIdActionId = os.getApiV1ActionsServiceIdActionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ActionsServiceIdActionIdExec =
  os.postApiV1ActionsServiceIdActionIdExec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ActionsServiceIdActionIdHelp = os.getApiV1ActionsServiceIdActionIdHelp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Login = os.getApiV1Login.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Logout = os.getApiV1Logout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Services = os.getApiV1Services.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Services = os.postApiV1Services.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServicesServiceId = os.getApiV1ServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1ServicesServiceId = os.deleteApiV1ServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
