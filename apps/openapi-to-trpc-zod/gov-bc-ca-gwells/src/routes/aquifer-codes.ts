import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  QualityConcernSchema,
  WaterUseSchema,
} from '../components'

const t = initTRPC.create()

export const aquiferCodesRouter = t.router({
  getAquiferCodesDemand: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferDemandSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesMaterials: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferMaterialSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesProductivity: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferProductivitySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesQualityConcerns: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(QualityConcernSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesSubtypes: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferSubtypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesVulnerability: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferVulnerabilitySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesWaterUse: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(WaterUseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
