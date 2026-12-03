import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchemaResponses = os.getSchemaResponses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchemaResponses = os.postSchemaResponses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemaResponsesSchemaResponseId = os.getSchemaResponsesSchemaResponseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSchemaResponsesSchemaResponseId =
  os.deleteSchemaResponsesSchemaResponseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSchemaResponsesSchemaResponseId = os.patchSchemaResponsesSchemaResponseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSchemaResponsesSchemaResponseIdActions =
  os.getSchemaResponsesSchemaResponseIdActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchemaResponsesSchemaResponseIdActions =
  os.postSchemaResponsesSchemaResponseIdActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId =
  os.getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSchemaResponsesSchemaResponseIdSchemaBlocks =
  os.getSchemaResponsesSchemaResponseIdSchemaBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId =
  os.getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
