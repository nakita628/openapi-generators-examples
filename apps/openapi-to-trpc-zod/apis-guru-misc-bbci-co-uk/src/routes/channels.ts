import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelBroadcasts: t.procedure
    .input(
      z.object({
        channel: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        from: z.string().exactOptional(),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelHighlights: t.procedure
    .input(
      z.object({
        channel: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        live: z.boolean().exactOptional(),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelProgrammes: t.procedure
    .input(
      z.object({
        channel: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelScheduleDate: t.procedure
    .input(
      z.object({
        channel: z.string(),
        date: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
