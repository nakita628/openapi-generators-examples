import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentsRouter = t.router({
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(z.object({ shield_information_barrier_segment_id: z.string() }))
    .output(ShieldInformationBarrierSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(
      z.object({
        shield_information_barrier_segment_id: z.string(),
        name: z
          .string()
          .regex(/\S+/)
          .meta({
            description: 'The updated name for the shield information barrier segment.',
            examples: ['Investment Banking'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The updated description for\nthe shield information barrier segment.',
            examples: [
              "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(z.object({ shield_information_barrier_segment_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegments: t.procedure
    .input(
      z.object({
        shield_information_barrier_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShieldInformationBarrierSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegments: t.procedure
    .input(
      z.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: z
          .string()
          .meta({
            description: 'Name of the shield information barrier segment.',
            examples: ['Investment Banking'],
          }),
        description: z
          .string()
          .meta({
            description: 'Description of the shield information barrier segment.',
            examples: [
              "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
