import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTicketTypesTicketTypeIdAttributes =
  os.postTicketTypesTicketTypeIdAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTicketTypesTicketTypeIdAttributesAttributeId =
  os.putTicketTypesTicketTypeIdAttributesAttributeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTicketTypes = os.getTicketTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTicketTypes = os.postTicketTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTicketTypesTicketTypeId = os.getTicketTypesTicketTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTicketTypesTicketTypeId = os.putTicketTypesTicketTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
