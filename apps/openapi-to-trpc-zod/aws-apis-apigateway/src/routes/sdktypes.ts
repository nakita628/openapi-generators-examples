import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

const t = initTRPC.create()

export const sdktypesRouter = t.router({
  getSdktypesSdktypeId: t.procedure
    .input(z.object({ sdktype_id: z.string() }))
    .output(SdkTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSdktypes: t.procedure
    .input(z.object({ position: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .output(SdkTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
