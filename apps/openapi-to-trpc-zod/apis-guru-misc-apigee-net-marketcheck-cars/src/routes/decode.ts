import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BuildSchema, NeoVINSchema } from '../components'

const t = initTRPC.create()

export const decodeRouter = t.router({
  getDecodeCarEpiVinSpecs: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), vin: z.string().min(10) }))
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarNeovinVinSpecs: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vin: z.string().min(10),
        include_generic: z.boolean().default(false).exactOptional(),
        force_decode: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NeoVINSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarVinSpecs: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), vin: z.string().min(17) }))
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
