import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferDemandSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesMaterials: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferMaterialSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesProductivity: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferProductivitySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesQualityConcerns: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(QualityConcernSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesSubtypes: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferSubtypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesVulnerability: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferVulnerabilitySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesWaterUse: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(WaterUseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
