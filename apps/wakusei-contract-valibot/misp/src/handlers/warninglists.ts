import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWarninglists = os.getWarninglists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWarninglists = os.postWarninglists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWarninglistsToggleEnable = os.postWarninglistsToggleEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWarninglistsViewWarninglistId = os.getWarninglistsViewWarninglistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWarninglistsCheckValue = os.postWarninglistsCheckValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWarninglistsUpdate = os.postWarninglistsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
