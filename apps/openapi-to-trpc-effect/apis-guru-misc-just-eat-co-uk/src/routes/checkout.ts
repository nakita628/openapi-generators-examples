import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckoutGetResponseSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutTenantCheckoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckoutGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCheckoutTenantCheckoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          checkoutId: Schema.String,
          customer: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                dateOfBirth: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
                  }),
                ),
                firstName: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ),
                  ).annotate({
                    description: "Customer's first name. \n\nAlso known as Given Name(s).\n",
                  }),
                ),
                lastName: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ),
                  ).annotate({
                    description:
                      "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
                  }),
                ),
                phoneNumber: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 16, {
                        expected: 'a string of at most 16 characters',
                      }),
                    ),
                  ).annotate({
                    description:
                      "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
                  }),
                ),
              }),
            ).annotate({ description: 'Details of the customer making the purchase.' }),
          ),
          fulfilment: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                location: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      address: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            administrativeArea: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 50, {
                                    expected: 'a string of at most 50 characters',
                                  }),
                                ),
                              ).annotate({
                                description:
                                  'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                              }),
                            ),
                            lines: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 100, {
                                      expected: 'a string of at most 100 characters',
                                    }),
                                  ).annotate({
                                    description: 'Represents part of a street address.',
                                  }),
                                ).check(Schema.isMinLength(1), Schema.isMaxLength(4)),
                              ).annotate({
                                description: 'One or more lines representing the street address.',
                              }),
                            ),
                            locality: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 50, {
                                    expected: 'a string of at most 50 characters',
                                  }),
                                ),
                              ).annotate({
                                description:
                                  'The locality of this address.\n\nAlso known as Town or City.\n',
                              }),
                            ),
                            postalCode: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 50, {
                                    expected: 'a string of at most 50 characters',
                                  }),
                                ),
                              ).annotate({ description: 'Postal code of this address.' }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'The postal address where the customer wants to receive the order.',
                        }),
                      ),
                      geolocation: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            latitude: Schema.Number.annotate({
                              description: 'The latitude of the geographical location.',
                            }),
                            longitude: Schema.Number.annotate({
                              description: 'The longitude of the geographical location.',
                            }),
                          }),
                        ).annotate({
                          description:
                            'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
                  }),
                ),
                time: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      asap: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                        }),
                      ),
                      scheduled: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            from: Schema.String.annotate({
                              description:
                                'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                            }),
                            to: Schema.String.annotate({
                              description:
                                'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                            }),
                          }),
                        ).annotate({
                          description:
                            'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Time the customer wants to receive the order i.e. when order is fulfilled.',
                  }),
                ),
              }),
            ).annotate({ description: 'How and when the items will be received by the customer.' }),
          ),
          notes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  note: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 250, {
                      expected: 'a string of at most 250 characters',
                    }),
                  ).annotate({ description: 'The contents of the note.' }),
                  type: Schema.Literal('delivery').annotate({ description: 'The type of note.' }),
                }).annotate({
                  description: 'Instructions about the order that the customer wants to submit.',
                }),
              ).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
            ).annotate({
              description: 'Instructions about the order that the customer wants to submit.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckoutUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutTenantCheckoutIdFulfilmentAvailabletimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAvailableFulfilmentTimesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
