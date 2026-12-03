import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AvailableNumbersSchema,
  CountrySchema,
  InboundNumbersSchema,
  ResponseSchema,
} from './components'

export const contract = {
  getAccountNumbers: oc
    .route({
      method: 'GET',
      path: '/account/numbers',
      summary: 'List the numbers you own',
      description: 'Retrieve all the inbound numbers associated with your Vonage account.',
    })
    .input(
      z.object({
        application_id: z.string().exactOptional(),
        has_application: z.stringbool().exactOptional(),
        country: CountrySchema.exactOptional(),
        pattern: z.string().exactOptional(),
        search_pattern: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(InboundNumbersSchema),
  postNumberBuy: oc
    .route({
      method: 'POST',
      path: '/number/buy',
      summary: 'Buy a number',
      description: 'Request to purchase a specific inbound number.',
    })
    .output(ResponseSchema),
  postNumberCancel: oc
    .route({
      method: 'POST',
      path: '/number/cancel',
      summary: 'Cancel a number',
      description: 'Cancel your subscription for a specific inbound number.',
    })
    .output(ResponseSchema),
  getNumberSearch: oc
    .route({
      method: 'GET',
      path: '/number/search',
      summary: 'Search available numbers',
      description: 'Retrieve inbound numbers that are available for the specified country.',
    })
    .input(
      z.object({
        country: CountrySchema,
        type: z.enum(['landline', 'mobile-lvn', 'landline-toll-free']).exactOptional(),
        pattern: z.string().exactOptional(),
        search_pattern: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .default(0)
          .exactOptional(),
        features: z
          .enum(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE'])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(AvailableNumbersSchema),
  postNumberUpdate: oc
    .route({
      method: 'POST',
      path: '/number/update',
      summary: 'Update a number',
      description: 'Change the behaviour of a number that you own.',
    })
    .output(ResponseSchema),
}
