import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const nlSearchModelsRouter = t.router({
  getNlSearchModels: t.procedure.output(v.array(NLSearchModelSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNlSearchModels: t.procedure
    .input(NLSearchModelCreateSchemaSchema)
    .output(NLSearchModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlSearchModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(NLSearchModelSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNlSearchModelsModelId: t.procedure
    .input(v.object({ modelId: v.string(), body: NLSearchModelCreateSchemaSchema }))
    .output(NLSearchModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNlSearchModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(NLSearchModelDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
