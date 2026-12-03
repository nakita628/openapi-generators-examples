import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ByoPhoneNumberSchema,
  CreateByoPhoneNumberDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  TelnyxPhoneNumberSchema,
  TwilioPhoneNumberSchema,
  VapiPhoneNumberSchema,
  VonagePhoneNumberSchema,
} from '../components'

export const getPhoneNumber = os
  .route({
    method: 'GET',
    path: '/phone-number',
    tags: ['Phone Numbers'],
    summary: 'List Phone Numbers',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.xor([
        z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
        z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
        z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
        z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
      ]),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumber = os
  .route({
    method: 'POST',
    path: '/phone-number',
    tags: ['Phone Numbers'],
    summary: 'Create Phone Number',
    successStatus: 201,
  })
  .input(
    z.xor([
      z.intersection(
        CreateByoPhoneNumberDTOSchema,
        z.object({ provider: z.literal('byo-phone-number') }),
      ),
      z.intersection(CreateTwilioPhoneNumberDTOSchema, z.object({ provider: z.literal('twilio') })),
      z.intersection(CreateVonagePhoneNumberDTOSchema, z.object({ provider: z.literal('vonage') })),
      z.intersection(CreateVapiPhoneNumberDTOSchema, z.object({ provider: z.literal('vapi') })),
      z.intersection(CreateTelnyxPhoneNumberDTOSchema, z.object({ provider: z.literal('telnyx') })),
    ]),
  )
  .output(
    z.xor([
      z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
      z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
      z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
      z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
      z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberId = os
  .route({
    method: 'GET',
    path: '/phone-number/{id}',
    tags: ['Phone Numbers'],
    summary: 'Get Phone Number',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
      z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
      z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
      z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
      z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone-number/{id}',
    tags: ['Phone Numbers'],
    summary: 'Delete Phone Number',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
      z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
      z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
      z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
      z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumberId = os
  .route({
    method: 'PATCH',
    path: '/phone-number/{id}',
    tags: ['Phone Numbers'],
    summary: 'Update Phone Number',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
      z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
      z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
      z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
      z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
