import { os } from '@orpc/server'
import * as z from 'zod'
import {
  NumberOrderPhoneNumberSchema,
  PaginationMetaSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

export const getNumberOrderPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/number_order_phone_numbers',
    tags: ['Number Orders'],
    summary: 'Retrieve a list of phone numbers associated to orders',
    description: 'Get a list of phone numbers associated to orders.',
    successDescription: 'Successful response with a list of number order phone numbers.',
  })
  .output(
    z.object({
      data: z.array(NumberOrderPhoneNumberSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberOrderPhoneNumbersNumberOrderPhoneNumberId = os
  .route({
    method: 'GET',
    path: '/number_order_phone_numbers/{number_order_phone_number_id}',
    tags: ['Number Orders'],
    summary: 'Retrieve a number order phone number.',
    description: 'Get an existing number order phone number.',
    successDescription: 'Successful response with details about a number order phone number.',
  })
  .input(z.object({ number_order_phone_number_id: z.string() }))
  .output(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId = os
  .route({
    method: 'PATCH',
    path: '/number_order_phone_numbers/{number_order_phone_number_id}',
    tags: ['Number Orders'],
    summary: 'Update a number order phone number.',
    description: 'Updates a number order phone number.',
    successDescription: 'Successful response with details about a number order phone number.',
  })
  .input(
    z.object({
      number_order_phone_number_id: z.string(),
      regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional(),
    }),
  )
  .output(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
