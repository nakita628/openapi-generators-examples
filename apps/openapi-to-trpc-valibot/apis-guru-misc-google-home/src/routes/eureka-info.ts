import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Example1Schema } from '../components'

const t = initTRPC.create()

export const eurekaInfoRouter = t.router({
  getEurekaInfo: t.procedure
    .input(
      v.object({
        params: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
            ],
          }),
        ),
        options: v.pipe(v.string(), v.metadata({ examples: ['detail,sign'] })),
        nonce: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1234512345] }),
        ),
      }),
    )
    .output(Example1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
