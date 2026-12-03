import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CheckoutGetResponseSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutTenantCheckoutId: t.procedure
    .input(z.object({ tenant: z.string(), checkoutId: z.string() }))
    .output(CheckoutGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCheckoutTenantCheckoutId: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        checkoutId: z.string(),
        customer: z
          .object({
            dateOfBirth: z
              .string()
              .nullable()
              .meta({
                description:
                  "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
              })
              .exactOptional(),
            firstName: z
              .string()
              .min(1)
              .max(100)
              .nullable()
              .meta({ description: "Customer's first name. \n\nAlso known as Given Name(s).\n" })
              .exactOptional(),
            lastName: z
              .string()
              .min(0)
              .max(100)
              .nullable()
              .meta({
                description: "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
              })
              .exactOptional(),
            phoneNumber: z
              .string()
              .min(3)
              .max(16)
              .nullable()
              .meta({
                description:
                  "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Details of the customer making the purchase.' })
          .exactOptional(),
        fulfilment: z
          .object({
            location: z
              .object({
                address: z
                  .object({
                    administrativeArea: z
                      .string()
                      .min(1)
                      .max(50)
                      .nullable()
                      .meta({
                        description:
                          'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                      })
                      .exactOptional(),
                    lines: z
                      .array(
                        z
                          .string()
                          .min(1)
                          .max(100)
                          .meta({ description: 'Represents part of a street address.' }),
                      )
                      .min(1)
                      .max(4)
                      .nullable()
                      .meta({ description: 'One or more lines representing the street address.' })
                      .exactOptional(),
                    locality: z
                      .string()
                      .min(1)
                      .max(50)
                      .nullable()
                      .meta({
                        description:
                          'The locality of this address.\n\nAlso known as Town or City.\n',
                      })
                      .exactOptional(),
                    postalCode: z
                      .string()
                      .min(1)
                      .max(50)
                      .nullable()
                      .meta({ description: 'Postal code of this address.' })
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({
                    description:
                      'The postal address where the customer wants to receive the order.',
                  })
                  .exactOptional(),
                geolocation: z
                  .object({
                    latitude: z
                      .number()
                      .meta({ description: 'The latitude of the geographical location.' }),
                    longitude: z
                      .number()
                      .meta({ description: 'The longitude of the geographical location.' }),
                  })
                  .nullable()
                  .meta({
                    description:
                      'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
              })
              .exactOptional(),
            time: z
              .object({
                asap: z
                  .boolean()
                  .meta({
                    description:
                      'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                  })
                  .exactOptional(),
                scheduled: z
                  .object({
                    from: z
                      .string()
                      .meta({
                        description:
                          'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                      }),
                    to: z
                      .string()
                      .meta({
                        description:
                          'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                      }),
                  })
                  .nullable()
                  .meta({
                    description:
                      'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Time the customer wants to receive the order i.e. when order is fulfilled.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'How and when the items will be received by the customer.' })
          .exactOptional(),
        notes: z
          .array(
            z
              .object({
                note: z.string().min(0).max(250).meta({ description: 'The contents of the note.' }),
                type: z.literal('delivery').meta({ description: 'The type of note.' }),
              })
              .meta({
                description: 'Instructions about the order that the customer wants to submit.',
              }),
          )
          .min(0)
          .max(1)
          .nullable()
          .meta({ description: 'Instructions about the order that the customer wants to submit.' })
          .exactOptional(),
      }),
    )
    .output(CheckoutUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutTenantCheckoutIdFulfilmentAvailabletimes: t.procedure
    .input(z.object({ tenant: z.string(), checkoutId: z.string() }))
    .output(GetAvailableFulfilmentTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
