import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTerminals = os.getTerminals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTerminalsScheduleActions = os.postTerminalsScheduleActions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTerminalsTerminalIdReassign = os.postTerminalsTerminalIdReassign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTerminalsTerminalIdTerminalLogos = os.getTerminalsTerminalIdTerminalLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTerminalsTerminalIdTerminalLogos =
  os.patchTerminalsTerminalIdTerminalLogos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTerminalsTerminalIdTerminalSettings =
  os.getTerminalsTerminalIdTerminalSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTerminalsTerminalIdTerminalSettings =
  os.patchTerminalsTerminalIdTerminalSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTerminalsTerminalIdTerminalThemesUnapply =
  os.postTerminalsTerminalIdTerminalThemesUnapply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTerminalsTerminalIdTerminalThemesIdApply =
  os.postTerminalsTerminalIdTerminalThemesIdApply.handler(async ({ input }) => { throw new Error('Not implemented') })
