import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const nlSearchModelsRouter = t.router({
  getNlSearchModels: t.procedure.output(z.array(NLSearchModelSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNlSearchModels: t.procedure
    .input(NLSearchModelCreateSchemaSchema)
    .output(NLSearchModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlSearchModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(NLSearchModelSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNlSearchModelsModelId: t.procedure
    .input(z.object({ modelId: z.string(), body: NLSearchModelCreateSchemaSchema }))
    .output(NLSearchModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNlSearchModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(NLSearchModelDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
