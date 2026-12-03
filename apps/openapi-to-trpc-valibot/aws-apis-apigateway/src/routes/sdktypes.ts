import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

const t = initTRPC.create()

export const sdktypesRouter = t.router({
  getSdktypesSdktypeId: t.procedure
    .input(v.object({ sdktype_id: v.string() }))
    .output(SdkTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSdktypes: t.procedure
    .input(v.partial(v.object({ position: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .output(SdkTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
