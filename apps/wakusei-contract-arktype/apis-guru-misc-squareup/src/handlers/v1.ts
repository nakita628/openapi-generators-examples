import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1MeEmployees = os.getV1MeEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MeEmployees = os.postV1MeEmployees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MeEmployeesEmployeeId = os.getV1MeEmployeesEmployeeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1MeEmployeesEmployeeId = os.putV1MeEmployeesEmployeeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1MeRoles = os.getV1MeRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MeRoles = os.postV1MeRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MeRolesRoleId = os.getV1MeRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1MeRolesRoleId = os.putV1MeRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocationIdOrders = os.getV1LocationIdOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocationIdOrdersOrderId = os.getV1LocationIdOrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1LocationIdOrdersOrderId = os.putV1LocationIdOrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1LocationIdPayments = os.getV1LocationIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocationIdPaymentsPaymentId = os.getV1LocationIdPaymentsPaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1LocationIdRefunds = os.getV1LocationIdRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1LocationIdRefunds = os.postV1LocationIdRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocationIdSettlements = os.getV1LocationIdSettlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1LocationIdSettlementsSettlementId =
  os.getV1LocationIdSettlementsSettlementId.handler(async ({ input }) => { throw new Error('Not implemented') })
