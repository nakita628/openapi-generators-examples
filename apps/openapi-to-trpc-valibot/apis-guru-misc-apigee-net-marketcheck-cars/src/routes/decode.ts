import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BuildSchema, NeoVINSchema } from '../components'

const t = initTRPC.create()

export const decodeRouter = t.router({
  getDecodeCarEpiVinSpecs: t.procedure
    .input(
      v.object({ api_key: v.optional(v.string()), vin: v.pipe(v.string(), v.minCodePoints(10)) }),
    )
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarNeovinVinSpecs: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        include_generic: v.optional(v.boolean(), false),
        force_decode: v.optional(v.boolean(), false),
      }),
    )
    .output(NeoVINSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarVinSpecs: t.procedure
    .input(
      v.object({ api_key: v.optional(v.string()), vin: v.pipe(v.string(), v.minCodePoints(17)) }),
    )
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
