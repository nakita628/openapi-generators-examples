import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  CriteriaOperandSchema,
  CriteriaSchema,
  GetAllTriggersResponseSchema,
} from '../components'

export const getTriggers = os
  .route({
    method: 'GET',
    path: '/triggers',
    tags: ['triggers'],
    summary: 'Get all triggers you have access to',
    successDescription: 'successful operation',
  })
  .output(GetAllTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTriggers = os
  .route({
    method: 'POST',
    path: '/triggers',
    tags: ['triggers'],
    summary: 'Setup a trigger',
    successStatus: 201,
    successDescription: 'successful add operation',
  })
  .input(AddTriggerRequestSchema)
  .output(AddTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTriggersTrigger = os
  .route({
    method: 'PUT',
    path: '/triggers/{trigger}',
    tags: ['triggers'],
    summary: 'Update a trigger',
    successDescription: 'Successful update operation',
  })
  .input(
    z.object({
      trigger: z.string(),
      criteria: z.xor([CriteriaSchema, CriteriaOperandSchema]),
      name: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTriggersTrigger = os
  .route({
    method: 'DELETE',
    path: '/triggers/{trigger}',
    tags: ['triggers'],
    summary: 'Delete a trigger',
    successStatus: 204,
    successDescription: 'Successful delete operation',
  })
  .input(z.object({ trigger: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
