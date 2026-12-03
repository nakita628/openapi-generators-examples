import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        sortBy: v.optional(v.picklist(['createdAt', 'updatedAt'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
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
    .input(v.object({ playerId: v.string() }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerId: t.procedure.input(v.object({ playerId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlayersPlayerId: t.procedure
    .input(v.object({ playerId: v.string(), body: PlayerUpdatePayloadSchema }))
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersPlayerIdLogo: t.procedure
    .input(v.object({ playerId: v.string() }))
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerIdLogo: t.procedure
    .input(v.object({ playerId: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
