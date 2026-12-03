import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConnectionTokenSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const racRouter = t.router({
  getRacConnectionTokens: t.procedure
    .input(
      z.object({
        device: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int().exactOptional(),
        search: z.string().exactOptional(),
        session__user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedConnectionTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(z.object({ connection_token_uuid: z.uuid() }))
    .output(ConnectionTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      z.object({
        connection_token_uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        provider: z.int(),
        device: z.uuid(),
      }),
    )
    .output(ConnectionTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(z.object({ connection_token_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      z.object({
        connection_token_uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        provider: z.int().exactOptional(),
        device: z.uuid().exactOptional(),
      }),
    )
    .output(ConnectionTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacConnectionTokensConnectionTokenUuidUsedBy: t.procedure
    .input(z.object({ connection_token_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacDevices: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRACDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
