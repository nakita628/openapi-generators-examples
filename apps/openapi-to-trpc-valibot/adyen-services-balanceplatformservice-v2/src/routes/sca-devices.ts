import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ deviceId: v.pipe(v.string(), v.codePoints(30)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScaDevicesDeviceId: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.string(), v.codePoints(30)),
        sdkOutput: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20000)),
          v.description(
            "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
          ),
        ),
      }),
    )
    .output(FinishScaDeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaDevicesDeviceIdScaAssociations: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.string(), v.codePoints(30)),
        entities: v.pipe(
          v.pipe(v.array(ScaEntitySchema), v.minLength(0), v.maxLength(5)),
          v.description('The list of entities to be associated.'),
        ),
      }),
    )
    .output(SubmitScaAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
