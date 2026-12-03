import { os } from '@orpc/server'
import {
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../components'

export const postSubaccount = os
  .route({
    method: 'POST',
    path: '/subaccount',
    tags: ['add subaccount'],
    summary: 'Ajoute un sous compte',
    description: 'Ajoute un sous compte',
    successDescription: 'Reponse OK',
  })
  .input(SubaccountAddRequestSchema)
  .output(SubaccountAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubaccount = os
  .route({
    method: 'PUT',
    path: '/subaccount',
    tags: ['edit subaccount'],
    summary: 'Edit a subaccount',
    description: 'Edit a subaccount',
    successDescription: 'Reponse OK',
  })
  .input(SubaccountRequestSchema)
  .output(SubaccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
