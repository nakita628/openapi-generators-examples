import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckoutGetResponseSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutTenantCheckoutId: t.procedure
    .input(v.object({ tenant: v.string(), checkoutId: v.string() }))
    .output(CheckoutGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCheckoutTenantCheckoutId: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        checkoutId: v.string(),
        customer: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  dateOfBirth: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
                    ),
                  ),
                  firstName: v.pipe(
                    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
                    v.description("Customer's first name. \n\nAlso known as Given Name(s).\n"),
                  ),
                  lastName: v.pipe(
                    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
                    v.description(
                      "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
                    ),
                  ),
                  phoneNumber: v.pipe(
                    v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(16))),
                    v.description(
                      "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
                    ),
                  ),
                }),
              ),
            ),
            v.description('Details of the customer making the purchase.'),
          ),
        ),
        fulfilment: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  location: v.pipe(
                    v.nullable(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  administrativeArea: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                    ),
                                    v.description(
                                      'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                                    ),
                                  ),
                                  lines: v.pipe(
                                    v.nullable(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(100),
                                            ),
                                            v.description('Represents part of a street address.'),
                                          ),
                                        ),
                                        v.minLength(1),
                                        v.maxLength(4),
                                      ),
                                    ),
                                    v.description(
                                      'One or more lines representing the street address.',
                                    ),
                                  ),
                                  locality: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                    ),
                                    v.description(
                                      'The locality of this address.\n\nAlso known as Town or City.\n',
                                    ),
                                  ),
                                  postalCode: v.pipe(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                    ),
                                    v.description('Postal code of this address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'The postal address where the customer wants to receive the order.',
                            ),
                          ),
                          geolocation: v.pipe(
                            v.nullable(
                              v.object({
                                latitude: v.pipe(
                                  v.number(),
                                  v.description('The latitude of the geographical location.'),
                                ),
                                longitude: v.pipe(
                                  v.number(),
                                  v.description('The longitude of the geographical location.'),
                                ),
                              }),
                            ),
                            v.description(
                              'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
                    ),
                  ),
                  time: v.pipe(
                    v.nullable(
                      v.partial(
                        v.object({
                          asap: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                            ),
                          ),
                          scheduled: v.pipe(
                            v.nullable(
                              v.object({
                                from: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                                  ),
                                ),
                                to: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Time the customer wants to receive the order i.e. when order is fulfilled.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('How and when the items will be received by the customer.'),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      note: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
                        v.description('The contents of the note.'),
                      ),
                      type: v.pipe(v.literal('delivery'), v.description('The type of note.')),
                    }),
                    v.description(
                      'Instructions about the order that the customer wants to submit.',
                    ),
                  ),
                ),
                v.minLength(0),
                v.maxLength(1),
              ),
            ),
            v.description('Instructions about the order that the customer wants to submit.'),
          ),
        ),
      }),
    )
    .output(CheckoutUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutTenantCheckoutIdFulfilmentAvailabletimes: t.procedure
    .input(v.object({ tenant: v.string(), checkoutId: v.string() }))
    .output(GetAvailableFulfilmentTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
