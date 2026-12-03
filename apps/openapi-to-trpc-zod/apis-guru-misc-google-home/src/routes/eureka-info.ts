import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Example1Schema } from '../components'

const t = initTRPC.create()

export const eurekaInfoRouter = t.router({
  getEurekaInfo: t.procedure
    .input(
      z.object({
        params: z
          .string()
          .meta({
            examples: [
              'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
            ],
          }),
        options: z.string().meta({ examples: ['detail,sign'] }),
        nonce: z.int32().meta({ examples: [1234512345] }),
      }),
    )
    .output(Example1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
