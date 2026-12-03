import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVariablesVariableIDLabels = os.getVariablesVariableIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVariablesVariableIDLabels = os.postVariablesVariableIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVariablesVariableIDLabelsLabelID =
  os.deleteVariablesVariableIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVariables = os.getVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVariables = os.postVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVariablesVariableID = os.getVariablesVariableID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVariablesVariableID = os.putVariablesVariableID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVariablesVariableID = os.deleteVariablesVariableID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVariablesVariableID = os.patchVariablesVariableID.handler(async ({ input }) => { throw new Error('Not implemented') })
