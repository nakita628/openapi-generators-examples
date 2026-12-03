import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      createdAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.union([
        v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
        v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
        v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
        v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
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
    v.union([
      v.intersect([
        CreateByoPhoneNumberDTOSchema,
        v.object({ provider: v.literal('byo-phone-number') }),
      ]),
      v.intersect([CreateTwilioPhoneNumberDTOSchema, v.object({ provider: v.literal('twilio') })]),
      v.intersect([CreateVonagePhoneNumberDTOSchema, v.object({ provider: v.literal('vonage') })]),
      v.intersect([CreateVapiPhoneNumberDTOSchema, v.object({ provider: v.literal('vapi') })]),
      v.intersect([CreateTelnyxPhoneNumberDTOSchema, v.object({ provider: v.literal('telnyx') })]),
    ]),
  )
  .output(
    v.union([
      v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
      v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
      v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
      v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
      v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
      v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
      v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
      v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
      v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
      v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
      v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
      v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
      v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
      v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
      v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
      v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
      v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
