import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericStringSchema } from '../components'

const t = initTRPC.create()

export const OperationGetShippingLabelActionGetShippingLabelRouter = t.router({
  getOperationGetShippingLabelActionGetShippingLabel: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetShippingLabel'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        jobIds: z.array(GenericStringSchema),
        name: z
          .string()
          .meta({
            description: 'Specifies the name of the person responsible for shipping this package.',
          })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: 'Specifies the name of the company that will ship this package.' })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'Specifies the phone number of the person responsible for shipping this package.',
          })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'Specifies the name of your country for the return address.' })
          .exactOptional(),
        stateOrProvince: z
          .string()
          .meta({
            description:
              'Specifies the name of your state or your province for the return address.',
          })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: 'Specifies the name of your city for the return address.' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'Specifies the postal code for the return address.' })
          .exactOptional(),
        street1: z
          .string()
          .meta({
            description:
              'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
          })
          .exactOptional(),
        street2: z
          .string()
          .meta({
            description:
              'Specifies the optional second part of the street address for the return address, for example Suite 100.',
          })
          .exactOptional(),
        street3: z
          .string()
          .meta({
            description:
              'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
          })
          .exactOptional(),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('GetShippingLabel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationGetShippingLabelActionGetShippingLabel: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetShippingLabel'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('GetShippingLabel'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
