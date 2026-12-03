import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example1Schema } from '../components'

const t = initTRPC.create()

export const eurekaInfoRouter = t.router({
  getEurekaInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.String.annotate({
            jsonSchemaExamples: [
              'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
            ],
          }),
          options: Schema.String.annotate({ jsonSchemaExamples: ['detail,sign'] }),
          nonce: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [1234512345],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Example1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
