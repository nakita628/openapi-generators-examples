import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        banks: v.array(ConnectorSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategories: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategoriesIdCategory: t.procedure
    .input(
      v.object({ id_category: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBanksCategoriesIdCategory: t.procedure
    .input(
      v.object({ id_category: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdBank: t.procedure
    .input(v.object({ id_bank: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorConnections: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        method: v.optional(v.string()),
        n: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.pipe(v.number(), v.integer())),
        occurences: v.optional(v.pipe(v.number(), v.integer())),
        source: v.optional(v.string()),
        minutes_without_sync: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogos: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogosMain: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogosThumbnail: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSources: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        sources: v.array(ConnectorSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSourcesIdConnectorSourceFields: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_connector_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        source_fields: v.array(ConnectorSourceFieldSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSourcesIdSource: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
