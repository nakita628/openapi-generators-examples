import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BeginScaDeviceRegistrationRequestSchema,
  BeginScaDeviceRegistrationResponseSchema,
  FinishScaDeviceRegistrationResponseSchema,
  ScaEntitySchema,
  SubmitScaAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scaDevicesRouter = t.router({
  postScaDevices: t.procedure
    .input(BeginScaDeviceRegistrationRequestSchema)
    .output(BeginScaDeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScaDevicesDeviceId: t.procedure
    .input(z.object({ deviceId: z.string().length(30) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScaDevicesDeviceId: t.procedure
    .input(
      z.object({
        deviceId: z.string().length(30),
        sdkOutput: z
          .string()
          .min(0)
          .max(20000)
          .meta({
            description:
              "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
          }),
      }),
    )
    .output(FinishScaDeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaDevicesDeviceIdScaAssociations: t.procedure
    .input(
      z.object({
        deviceId: z.string().length(30),
        entities: z
          .array(ScaEntitySchema)
          .min(0)
          .max(5)
          .meta({ description: 'The list of entities to be associated.' }),
      }),
    )
    .output(SubmitScaAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
