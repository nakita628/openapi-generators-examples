import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PlayerCreationPayloadSchema,
  PlayerSchema,
  PlayerUpdatePayloadSchema,
  PlayersListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const playersRouter = t.router({
  getPlayers: t.procedure
    .input(
      z.object({
        sortBy: z.enum(['createdAt', 'updatedAt']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(PlayersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayers: t.procedure
    .input(PlayerCreationPayloadSchema)
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerId: t.procedure
    .input(z.object({ playerId: z.string() }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerId: t.procedure.input(z.object({ playerId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlayersPlayerId: t.procedure
    .input(z.object({ playerId: z.string(), body: PlayerUpdatePayloadSchema }))
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersPlayerIdLogo: t.procedure
    .input(z.object({ playerId: z.string() }))
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerIdLogo: t.procedure
    .input(z.object({ playerId: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
