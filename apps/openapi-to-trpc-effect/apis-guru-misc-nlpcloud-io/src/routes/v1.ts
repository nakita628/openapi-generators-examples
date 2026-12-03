import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DependenciesOutSchema,
  EntitiesOutSchema,
  SentenceDependenciesOutSchema,
  UserRequestInSchema,
  VersionOutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EnCoreWebSm: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1EnCoreWebSmDependencies: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestInSchema))
    .output(Schema.toStandardSchemaV1(DependenciesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnCoreWebSmEntities: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestInSchema))
    .output(Schema.toStandardSchemaV1(EntitiesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnCoreWebSmSentenceDependencies: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestInSchema))
    .output(Schema.toStandardSchemaV1(SentenceDependenciesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnCoreWebSmVersion: t.procedure
    .output(Schema.toStandardSchemaV1(VersionOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
