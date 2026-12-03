import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteModelResponseSchema, ListModelsResponseSchema, ModelSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(ListModelsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getModelsModel: t.procedure
    .input(v.object({ model: v.pipe(v.string(), v.metadata({ examples: ['text-davinci-001'] })) }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModel: t.procedure
    .input(
      v.object({
        model: v.pipe(
          v.string(),
          v.metadata({ examples: ['curie:ft-acmeco-2021-03-03-21-44-20'] }),
        ),
      }),
    )
    .output(DeleteModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
