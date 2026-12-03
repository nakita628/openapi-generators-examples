import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SupportedDevicesInfoSchema } from '../components'

const t = initTRPC.create()

export const supportedDevicesRouter = t.router({
  getSupportedDevices: t.procedure
    .input(
      v.partial(
        v.object({
          core_version: v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        }),
      ),
    )
    .output(SupportedDevicesInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
