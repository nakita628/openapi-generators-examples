import { oc } from '@orpc/contract'
import {
  AssignTerminalsRequestSchema,
  AssignTerminalsResponseSchema,
  FindTerminalRequestSchema,
  FindTerminalResponseSchema,
  GetStoresUnderAccountRequestSchema,
  GetStoresUnderAccountResponseSchema,
  GetTerminalDetailsRequestSchema,
  GetTerminalDetailsResponseSchema,
  GetTerminalsUnderAccountRequestSchema,
  GetTerminalsUnderAccountResponseSchema,
} from './components'

export const contract = {
  postAssignTerminals: oc
    .route({
      method: 'POST',
      path: '/assignTerminals',
      tags: ['General'],
      summary: 'Assign terminals',
      description:
        'Assigns one or more payment terminals to a merchant account or a store. You can also use this endpoint to reassign terminals between merchant accounts or stores, and to unassign a terminal and return it to company inventory.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AssignTerminalsRequestSchema)
    .output(AssignTerminalsResponseSchema),
  postFindTerminal: oc
    .route({
      method: 'POST',
      path: '/findTerminal',
      tags: ['General'],
      summary: 'Get the account or store of a terminal',
      description:
        'Returns the company account, merchant account, or store that a payment terminal is assigned to.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(FindTerminalRequestSchema)
    .output(FindTerminalResponseSchema),
  postGetStoresUnderAccount: oc
    .route({
      method: 'POST',
      path: '/getStoresUnderAccount',
      tags: ['General'],
      summary: 'Get the stores of an account',
      description:
        'Returns a list of stores associated with a company account or a merchant account, including the status of each store.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetStoresUnderAccountRequestSchema)
    .output(GetStoresUnderAccountResponseSchema),
  postGetTerminalDetails: oc
    .route({
      method: 'POST',
      path: '/getTerminalDetails',
      tags: ['General'],
      summary: 'Get the details of a terminal',
      description:
        'Returns the details of a payment terminal, including where the terminal is assigned to. The response returns the same details that are provided in the terminal list in your Customer Area and in the Terminal Fleet report.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetTerminalDetailsRequestSchema)
    .output(GetTerminalDetailsResponseSchema),
  postGetTerminalsUnderAccount: oc
    .route({
      method: 'POST',
      path: '/getTerminalsUnderAccount',
      tags: ['General'],
      summary: 'Get the list of terminals',
      description:
        'Returns a list of payment terminals associated with a company account, merchant account, or store. The response shows whether the terminals are in the inventory, or in-store (ready for boarding or already boarded).\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetTerminalsUnderAccountRequestSchema)
    .output(GetTerminalsUnderAccountResponseSchema),
}
