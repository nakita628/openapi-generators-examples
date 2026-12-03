import { type } from 'arktype'

export const Leg1Schema = type({
  destination_airport_code: 'string',
  origin_airport_code: 'string',
  travel_class: 'string',
})

export type Leg1Schema = typeof Leg1Schema.infer

export const AirtravelMultilegRequestSchema = type({
  apiKey_l1: 'string',
  apiKey_l2: 'string',
  contactEmail: 'string',
  contactFirstName: 'string',
  contactLastName: 'string',
  leg1: Leg1Schema,
  leg2: Leg1Schema,
  leg3: Leg1Schema,
  legs_count: 'string',
  number_of_passengers: 'string',
  travel_mode: 'string',
})

export type AirtravelMultilegRequestSchema = typeof AirtravelMultilegRequestSchema.infer
