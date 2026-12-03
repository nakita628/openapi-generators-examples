import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MeterSchema } from '../components'

const t = initTRPC.create()

export const meteredFeaturesRouter = t.router({
  postMeteredFeaturesMeteredFeatureIdReactivateCommand: t.procedure
    .input(v.object({ 'metered-feature-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          meter: v.pipe(
            MeterSchema,
            v.description('Resource object representing the meter for the metered feature.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdDelete: t.procedure
    .input(v.object({ 'metered-feature-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          meter: v.pipe(
            MeterSchema,
            v.description('Resource object representing the meter for the metered feature.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeatures: t.procedure
    .output(
      v.pipe(
        v.object({
          meter: v.pipe(
            MeterSchema,
            v.description('Resource object representing the meter for the metered feature.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdArchiveCommand: t.procedure
    .input(v.object({ 'metered-feature-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          meter: v.pipe(
            MeterSchema,
            v.description('Resource object representing the meter for the metered feature.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
