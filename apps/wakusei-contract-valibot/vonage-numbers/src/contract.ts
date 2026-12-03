import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        application_id: v.optional(v.string()),
        has_application: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        country: v.optional(CountrySchema),
        pattern: v.optional(v.string()),
        search_pattern: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        country: CountrySchema,
        type: v.optional(v.picklist(['landline', 'mobile-lvn', 'landline-toll-free'])),
        pattern: v.optional(v.string()),
        search_pattern: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        features: v.optional(
          v.picklist(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE']),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
