import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDeviceRegistrationResultSchema } from '../components'

const t = initTRPC.create()

export const GetDeviceRegistrationRouter = t.router({
  postGetDeviceRegistration: t.procedure
    .input(
      z.object({
        DeviceName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({
            description:
              'The unique name of the device you want to get the registration status from.',
          }),
        DeviceFleetName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the fleet that the device belongs to.' }),
      }),
    )
    .output(GetDeviceRegistrationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
