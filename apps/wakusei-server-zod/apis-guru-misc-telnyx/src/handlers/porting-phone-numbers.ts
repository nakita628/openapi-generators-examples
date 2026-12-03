import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivationStatusSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PortabilityStatusSchema,
} from '../components'

export const getPortingPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/porting_phone_numbers',
    tags: ['Porting Order'],
    summary: 'List all porting phone numbers',
    description: 'Returns a list of your porting phone numbers.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[porting_order_id]': z.uuid().exactOptional(),
      'filter[phone_number]': z.string().exactOptional(),
      'filter[activation_status]': ActivationStatusSchema.exactOptional(),
      'filter[portability_status]': PortabilityStatusSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PhoneNumberSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
