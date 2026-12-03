import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIncidentWorkflows = os.getIncidentWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIncidentWorkflows = os.postIncidentWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIncidentWorkflowsId = os.getIncidentWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIncidentWorkflowsId = os.putIncidentWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIncidentWorkflowsId = os.deleteIncidentWorkflowsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIncidentWorkflowsIdInstances = os.postIncidentWorkflowsIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIncidentWorkflowsActions = os.getIncidentWorkflowsActions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIncidentWorkflowsActionsId = os.getIncidentWorkflowsActionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIncidentWorkflowsTriggers = os.getIncidentWorkflowsTriggers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIncidentWorkflowsTriggers = os.postIncidentWorkflowsTriggers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIncidentWorkflowsTriggersId = os.getIncidentWorkflowsTriggersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putIncidentWorkflowsTriggersId = os.putIncidentWorkflowsTriggersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteIncidentWorkflowsTriggersId = os.deleteIncidentWorkflowsTriggersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIncidentWorkflowsTriggersIdServices =
  os.postIncidentWorkflowsTriggersIdServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId =
  os.deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
