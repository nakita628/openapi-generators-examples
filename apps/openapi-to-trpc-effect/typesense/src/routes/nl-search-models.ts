import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const nlSearchModelsRouter = t.router({
  getNlSearchModels: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NLSearchModelSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlSearchModels: t.procedure
    .input(Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema))
    .output(Schema.toStandardSchemaV1(NLSearchModelSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlSearchModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(NLSearchModelSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNlSearchModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ modelId: Schema.String, body: NLSearchModelCreateSchemaSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NLSearchModelSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNlSearchModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(NLSearchModelDeleteSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
