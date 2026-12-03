import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        catalog_name: v.optional(v.string()),
        schema_name: v.optional(v.string()),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(v.boolean(), false),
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
    .input(v.object({ full_name: v.string(), include_browse: v.optional(v.boolean(), false) }))
    .output(RegisteredModelInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullName: t.procedure
    .input(v.object({ full_name: v.string(), force: v.optional(v.boolean()) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullName: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the new owner. Only a metastore admin can transfer a model to another user.',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the model.'))),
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
      v.object({
        full_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(ListModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersionsVersion: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ModelVersionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullNameVersionsVersion: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersion: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
      }),
    )
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersionFinalize: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
