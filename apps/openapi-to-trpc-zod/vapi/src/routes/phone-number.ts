import { initTRPC, TRPCError } from '@trpc/server'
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
  UpdateByoPhoneNumberDTOSchema,
  UpdateTelnyxPhoneNumberDTOSchema,
  UpdateTwilioPhoneNumberDTOSchema,
  UpdateVapiPhoneNumberDTOSchema,
  UpdateVonagePhoneNumberDTOSchema,
  VapiPhoneNumberSchema,
  VonagePhoneNumberSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberRouter = t.router({
  getPhoneNumber: t.procedure
    .input(
      z.object({
        limit: z.number().min(0).max(1000).exactOptional(),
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
          z.intersection(
            ByoPhoneNumberSchema,
            z.object({ provider: z.literal('byo-phone-number') }),
          ),
          z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
          z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
          z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
          z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumber: t.procedure
    .input(
      z.xor([
        z.intersection(
          CreateByoPhoneNumberDTOSchema,
          z.object({ provider: z.literal('byo-phone-number') }),
        ),
        z.intersection(
          CreateTwilioPhoneNumberDTOSchema,
          z.object({ provider: z.literal('twilio') }),
        ),
        z.intersection(
          CreateVonagePhoneNumberDTOSchema,
          z.object({ provider: z.literal('vonage') }),
        ),
        z.intersection(CreateVapiPhoneNumberDTOSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(
          CreateTelnyxPhoneNumberDTOSchema,
          z.object({ provider: z.literal('telnyx') }),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumberId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumberId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        body: z.xor([
          z.intersection(
            UpdateByoPhoneNumberDTOSchema,
            z.object({ provider: z.literal('byo-phone-number') }),
          ),
          z.intersection(
            UpdateTwilioPhoneNumberDTOSchema,
            z.object({ provider: z.literal('twilio') }),
          ),
          z.intersection(
            UpdateVonagePhoneNumberDTOSchema,
            z.object({ provider: z.literal('vonage') }),
          ),
          z.intersection(UpdateVapiPhoneNumberDTOSchema, z.object({ provider: z.literal('vapi') })),
          z.intersection(
            UpdateTelnyxPhoneNumberDTOSchema,
            z.object({ provider: z.literal('telnyx') }),
          ),
        ]),
      }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
