import { os } from '@orpc/server'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchAltCreateResponseSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchCreateResponseSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchGetResponseSchema,
  DepositSwitchTokenCreateRequestSchema,
  DepositSwitchTokenCreateResponseSchema,
} from '../components'

export const postDepositSwitchAltCreate = os
  .route({
    method: 'POST',
    path: '/deposit_switch/alt/create',
    tags: ['plaid'],
    summary: 'Create a deposit switch without using Plaid Exchange',
    description:
      'This endpoint provides an alternative to `/deposit_switch/create` for customers who have not yet fully integrated with Plaid Exchange. Like `/deposit_switch/create`, it creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
  })
  .input(DepositSwitchAltCreateRequestSchema)
  .output(DepositSwitchAltCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDepositSwitchCreate = os
  .route({
    method: 'POST',
    path: '/deposit_switch/create',
    tags: ['plaid'],
    summary: 'Create a deposit switch',
    description:
      'This endpoint creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
  })
  .input(DepositSwitchCreateRequestSchema)
  .output(DepositSwitchCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDepositSwitchGet = os
  .route({
    method: 'POST',
    path: '/deposit_switch/get',
    tags: ['plaid'],
    summary: 'Retrieve a deposit switch',
    description:
      "This endpoint returns information related to how the user has configured their payroll allocation and the state of the switch. You can use this information to build logic related to the user's direct deposit allocation preferences.",
  })
  .input(DepositSwitchGetRequestSchema)
  .output(DepositSwitchGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDepositSwitchTokenCreate = os
  .route({
    method: 'POST',
    path: '/deposit_switch/token/create',
    tags: ['plaid'],
    summary: 'Create a deposit switch token',
    description:
      'In order for the end user to take action, you will need to create a public token representing the deposit switch. This token is used to initialize Link. It can be used one time and expires after 30 minutes.\n',
  })
  .input(DepositSwitchTokenCreateRequestSchema)
  .output(DepositSwitchTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
