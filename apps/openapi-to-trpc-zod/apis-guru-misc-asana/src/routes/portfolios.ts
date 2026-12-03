import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../components'

const t = initTRPC.create()

export const portfoliosRouter = t.router({
  getPortfolios: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        owner: z.string(),
      }),
    )
    .output(z.object({ data: z.array(PortfolioCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolios: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: PortfolioRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGid: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPortfoliosPortfolioGid: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: PortfolioRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortfoliosPortfolioGid: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddCustomFieldSetting: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        data: AddCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddItem: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: PortfolioAddItemRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddMembers: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: AddMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidCustomFieldSettings: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidItems: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidPortfolioMemberships: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveCustomFieldSetting: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveItem: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: PortfolioRemoveItemRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveMembers: t.procedure
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: RemoveMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
