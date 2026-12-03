import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ControllerDebuggeesRegister = os.postV2ControllerDebuggeesRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ControllerDebuggeesDebuggeeIdBreakpoints =
  os.getV2ControllerDebuggeesDebuggeeIdBreakpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2ControllerDebuggeesDebuggeeIdBreakpointsId =
  os.putV2ControllerDebuggeesDebuggeeIdBreakpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DebuggerDebuggees = os.getV2DebuggerDebuggees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DebuggerDebuggeesDebuggeeIdBreakpoints =
  os.getV2DebuggerDebuggeesDebuggeeIdBreakpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet =
  os.postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId =
  os.getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId =
  os.deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
