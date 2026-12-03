import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvents202609EventDefinitions = os.getEvents202609EventDefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEvents202609EventDefinitions = os.postEvents202609EventDefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEvents202609EventDefinitionsEventName =
  os.getEvents202609EventDefinitionsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEvents202609EventDefinitionsEventName =
  os.deleteEvents202609EventDefinitionsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEvents202609EventDefinitionsEventName =
  os.patchEvents202609EventDefinitionsEventName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEvents202609EventDefinitionsEventNameProperty =
  os.postEvents202609EventDefinitionsEventNameProperty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEvents202609EventDefinitionsEventNamePropertyPropertyName =
  os.deleteEvents202609EventDefinitionsEventNamePropertyPropertyName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchEvents202609EventDefinitionsEventNamePropertyPropertyName =
  os.patchEvents202609EventDefinitionsEventNamePropertyPropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEvents202609SendBatch = os.postEvents202609SendBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
