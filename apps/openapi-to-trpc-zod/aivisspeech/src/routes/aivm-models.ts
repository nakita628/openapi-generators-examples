import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AivmInfoSchema } from '../components'

const t = initTRPC.create()

export const aivmModelsRouter = t.router({
  getAivmModels: t.procedure.output(z.record(z.string(), AivmInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAivmModelsInstall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAivmModelsAivmModelUuid: t.procedure
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    )
    .output(AivmInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidLoad: t.procedure
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidUnload: t.procedure
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidUpdate: t.procedure
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAivmModelsAivmModelUuidUninstall: t.procedure
    .input(
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
