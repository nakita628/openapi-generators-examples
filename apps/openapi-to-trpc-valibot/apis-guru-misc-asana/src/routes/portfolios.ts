import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
        workspace: v.string(),
        owner: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PortfolioCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolios: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          data: PortfolioRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: PortfolioResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGid: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: PortfolioResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPortfoliosPortfolioGid: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(PortfolioRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: PortfolioResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortfoliosPortfolioGid: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddCustomFieldSetting: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        data: v.optional(AddCustomFieldSettingRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CustomFieldSettingResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddItem: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(PortfolioAddItemRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddMembers: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(AddMembersRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: PortfolioResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidCustomFieldSettings: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidItems: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidPortfolioMemberships: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        user: v.optional(v.string()),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PortfolioMembershipCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveCustomFieldSetting: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        data: v.optional(RemoveCustomFieldSettingRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveItem: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(PortfolioRemoveItemRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveMembers: t.procedure
    .input(
      v.object({
        portfolio_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(RemoveMembersRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: PortfolioResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
