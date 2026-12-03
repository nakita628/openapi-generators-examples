import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetConnectionResponseSchema, StartConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(
      z.object({
        ConnectionId: z
          .string()
          .regex(/^[a-zA-Z0-9+\/=]{1,1024}$/)
          .min(1)
          .max(1024),
      }),
    )
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      z.object({
        DeviceSerialNumber: z
          .string()
          .regex(/^(\w+)$/)
          .min(1)
          .max(100)
          .meta({ description: ' The serial number of the dongle. ' }),
        AssetId: z
          .string()
          .regex(/^(\w+)$/)
          .min(1)
          .max(100)
          .meta({ description: ' The ID of the Outpost server. ' }),
        ClientPublicKey: z
          .string()
          .regex(/^[a-zA-Z0-9\/+]{43}=$/)
          .length(44)
          .meta({ description: ' The public key of the client. ' }),
        NetworkInterfaceDeviceIndex: z
          .int()
          .min(0)
          .max(1)
          .meta({
            description: ' The device index of the network interface on the Outpost server. ',
          }),
      }),
    )
    .output(StartConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
