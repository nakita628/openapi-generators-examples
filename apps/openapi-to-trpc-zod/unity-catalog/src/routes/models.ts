import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateModelVersionSchema,
  CreateRegisteredModelSchema,
  ListModelVersionsResponseSchema,
  ListRegisteredModelsResponseSchema,
  ModelVersionInfoSchema,
  RegisteredModelInfoSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(
      z.object({
        catalog_name: z.string().exactOptional(),
        schema_name: z.string().exactOptional(),
        max_results: z.int32().max(50).exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListRegisteredModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(CreateRegisteredModelSchema)
    .output(RegisteredModelInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullName: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RegisteredModelInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullName: t.procedure
    .input(z.object({ full_name: z.string(), force: z.boolean().exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullName: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        owner: z
          .string()
          .meta({
            description:
              'Username of the new owner. Only a metastore admin can transfer a model to another user.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'User-provided free-form text description.' })
          .exactOptional(),
        new_name: z.string().meta({ description: 'New name for the model.' }).exactOptional(),
      }),
    )
    .output(RegisteredModelInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsVersions: t.procedure
    .input(CreateModelVersionSchema)
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersions: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        max_results: z.int32().max(50).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(ListModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersionsVersion: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ModelVersionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullNameVersionsVersion: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersion: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        comment: z
          .string()
          .meta({ description: 'User-provided free-form text description.' })
          .exactOptional(),
      }),
    )
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersionFinalize: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
