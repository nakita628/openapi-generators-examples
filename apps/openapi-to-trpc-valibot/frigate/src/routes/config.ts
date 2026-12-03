import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppConfigSetBodySchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfigSchemaJson: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfig: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigRawPaths: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigRaw: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConfigSave: t.procedure
    .input(v.object({ save_option: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConfigSet: t.procedure
    .input(AppConfigSetBodySchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
