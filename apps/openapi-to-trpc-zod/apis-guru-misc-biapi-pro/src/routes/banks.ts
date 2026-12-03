import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConnectionSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const banksRouter = t.router({
  getBanks: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        banks: z.array(ConnectorSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategories: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategoriesIdCategory: t.procedure
    .input(z.object({ id_category: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBanksCategoriesIdCategory: t.procedure
    .input(z.object({ id_category: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdBank: t.procedure
    .input(z.object({ id_bank: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorConnections: t.procedure
    .input(
      z.object({
        id_connector: z.int(),
        method: z.string().exactOptional(),
        n: z.int().exactOptional(),
        type: z.int().exactOptional(),
        occurences: z.int().exactOptional(),
        source: z.string().exactOptional(),
        minutes_without_sync: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogos: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogosMain: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogosThumbnail: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSources: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        sources: z.array(ConnectorSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSourcesIdConnectorSourceFields: t.procedure
    .input(
      z.object({
        id_connector: z.int(),
        id_connector_source: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        source_fields: z.array(ConnectorSourceFieldSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSourcesIdSource: t.procedure
    .input(
      z.object({ id_connector: z.int(), id_source: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
