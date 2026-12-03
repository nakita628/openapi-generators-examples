import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SupportedDevicesInfoSchema } from '../components'

const t = initTRPC.create()

export const supportedDevicesRouter = t.router({
  getSupportedDevices: t.procedure
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(SupportedDevicesInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
