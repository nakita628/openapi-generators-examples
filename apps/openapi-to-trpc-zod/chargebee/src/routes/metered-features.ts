import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MeterSchema } from '../components'

const t = initTRPC.create()

export const meteredFeaturesRouter = t.router({
  postMeteredFeaturesMeteredFeatureIdReactivateCommand: t.procedure
    .input(z.object({ 'metered-feature-id': z.string() }))
    .output(
      z
        .object({
          meter: MeterSchema.meta({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdDelete: t.procedure
    .input(z.object({ 'metered-feature-id': z.string() }))
    .output(
      z
        .object({
          meter: MeterSchema.meta({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeatures: t.procedure
    .output(
      z
        .object({
          meter: MeterSchema.meta({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdArchiveCommand: t.procedure
    .input(z.object({ 'metered-feature-id': z.string() }))
    .output(
      z
        .object({
          meter: MeterSchema.meta({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
