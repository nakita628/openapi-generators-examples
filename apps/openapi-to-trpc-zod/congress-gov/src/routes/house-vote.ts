import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HouseVoteMembersSchema, HouseVoteNumberSchema, HouseVoteSchema } from '../components'

const t = initTRPC.create()

export const houseVoteRouter = t.router({
  getHouseVote: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseVoteCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseVoteCongressSession: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        session: z.union([z.literal(1), z.literal(2)]),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseVoteCongressSessionVoteNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        session: z.union([z.literal(1), z.literal(2)]),
        voteNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseVoteNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseVoteCongressSessionVoteNumberMembers: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        session: z.union([z.literal(1), z.literal(2)]),
        voteNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseVoteMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
